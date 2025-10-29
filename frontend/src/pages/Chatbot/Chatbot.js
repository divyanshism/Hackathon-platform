// Fixed Chatbot.js
import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import './Chatbot.css';
import faqData from './faqData';

const Chatbot = () => {
  // Precomputed data structures for faster matching (moved inside component)
  const FAQ_INDEX = useMemo(() => {
    const exactMatchMap = new Map();
    const keywordMap = new Map();
    const normalizedQuestions = new Map();
    
    faqData.forEach(faq => {
      // Create exact match index
      const normQuestion = faq.question.toLowerCase().trim();
      exactMatchMap.set(normQuestion, faq.answer);
      normalizedQuestions.set(normQuestion, faq);
      
      // Create keyword index
      const words = normQuestion.split(/\s+/);
      words.forEach(word => {
        if (word.length > 3) {
          if (!keywordMap.has(word)) {
            keywordMap.set(word, []);
          }
          keywordMap.get(word).push(faq);
        }
      });
    });
    
    return { exactMatchMap, keywordMap, normalizedQuestions };
  }, []);

  const [messages, setMessages] = useState(() => {
    try {
      const savedChat = localStorage.getItem('chatHistory');
      return savedChat ? JSON.parse(savedChat) : [
        { 
          text: "Hello! I'm your FAQ assistant. How can I help you today?", 
          sender: 'bot',
          timestamp: Date.now()
        }
      ];
    } catch (e) {
      return [
        { 
          text: "Hello! I'm your FAQ assistant. How can I help you today?", 
          sender: 'bot',
          timestamp: Date.now()
        }
      ];
    }
  });
  
  const [inputValue, setInputValue] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);
  const chatHistoryRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  // Save chat history to localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        localStorage.setItem('chatHistory', JSON.stringify(messages));
      } catch (e) {
        console.error('LocalStorage quota exceeded');
      }
    }, 500);
    
    return () => clearTimeout(timer);
  }, [messages]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (chatEndRef.current && !hasNewMessage) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, hasNewMessage]);

  // Focus input when not typing
  useEffect(() => {
    if (!isBotTyping && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isBotTyping]);

  // Optimized FAQ matching algorithm
  const findBestResponse = useCallback((query) => {
    const searchTerm = query.toLowerCase().trim();
    if (!searchTerm) return null;
    
    // 1. Exact match (instant lookup)
    if (FAQ_INDEX.exactMatchMap.has(searchTerm)) {
      return FAQ_INDEX.exactMatchMap.get(searchTerm);
    }
    
    // 2. Question contains search term (fuzzy match)
    for (const [question, faq] of FAQ_INDEX.normalizedQuestions) {
      if (question.includes(searchTerm)) {
        return faq.answer;
      }
    }
    
    // 3. Keyword match (using prebuilt index)
    const queryWords = searchTerm.split(/\s+/).filter(w => w.length > 3);
    const keywordMatches = new Map();
    
    queryWords.forEach(word => {
      if (FAQ_INDEX.keywordMap.has(word)) {
        FAQ_INDEX.keywordMap.get(word).forEach(faq => {
          const count = keywordMatches.get(faq) || 0;
          keywordMatches.set(faq, count + 1);
        });
      }
    });
    
    if (keywordMatches.size > 0) {
      // Get best match by keyword count
      const bestMatch = Array.from(keywordMatches.entries())
        .sort((a, b) => b[1] - a[1])[0][0];
      return bestMatch.answer;
    }
    
    return null;
  }, [FAQ_INDEX]);

  // Throttled message handler
  const handleSend = useCallback(() => {
    const trimmedInput = inputValue.trim();
    if (!trimmedInput || isBotTyping) return;
    
    // Add user message
    const userMessage = { 
      text: trimmedInput, 
      sender: 'user',
      timestamp: Date.now()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setShowSuggestions(false);
    setIsBotTyping(true);
    
    // Clear any existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    // Process response with minimal delay
    typingTimeoutRef.current = setTimeout(() => {
      const response = findBestResponse(trimmedInput);
      
      setMessages(prev => [
        ...prev, 
        { 
          text: response || "I'm sorry, I don't have information on that. Please try asking something else.", 
          sender: 'bot',
          timestamp: Date.now()
        }
      ]);
      
      setIsBotTyping(false);
      if (!response) setShowSuggestions(true);
    }, 300); // Reduced typing delay
  }, [inputValue, isBotTyping, findBestResponse]);

  // Handle scroll events for new message indicator
  const handleScroll = useCallback(() => {
    if (!chatHistoryRef.current) return;
    
    const { scrollTop, scrollHeight, clientHeight } = chatHistoryRef.current;
    const isAtBottom = scrollHeight - scrollTop <= clientHeight + 50;
    setHasNewMessage(!isAtBottom);
  }, []);

  const scrollToBottom = () => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
      setHasNewMessage(false);
    }
  };

  const handleSuggestionClick = useCallback((question) => {
    setInputValue(question);
    setTimeout(handleSend, 50);
  }, [handleSend]);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = useCallback(() => {
    setMessages([
      { 
        text: "Hello! I'm your FAQ assistant. How can I help you today?", 
        sender: 'bot',
        timestamp: Date.now()
      }
    ]);
    setShowSuggestions(true);
    setHasNewMessage(false);
  }, []);

  // Format message timestamp efficiently
  const formatTime = useCallback((timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }, []);

  // Memoized message list
  const messageList = useMemo(() => 
    messages.map((msg, index) => (
      <MessageItem 
        key={`${index}-${msg.timestamp}`}
        msg={msg}
        formatTime={formatTime}
        isNew={index === messages.length - 1}
      />
    ))
  , [messages, formatTime]);

  return (
    <div className="chatbot-app">
      <header className="chat-header">
        <h1>FAQ Assistant</h1>
        <button 
          className="clear-chat-btn"
          onClick={clearChat}
          aria-label="Clear conversation"
        >
          Clear Chat
        </button>
      </header>
      
      <div 
        className="chat-history"
        ref={chatHistoryRef}
        onScroll={handleScroll}
      >
        {messageList}
        
        {isBotTyping && (
          <div className="message bot-message">
            <div className="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
        
        {hasNewMessage && (
          <button 
            className="scroll-bottom-btn"
            onClick={scrollToBottom}
            aria-label="Scroll to bottom"
          >
            ↓ New Messages
          </button>
        )}
        
        <div ref={chatEndRef} />
      </div>
      
      {showSuggestions && (
        <div className="suggestions-container">
          <div className="suggestions-header">
            <span>Frequently Asked:</span>
          </div>
          <div className="suggestions-grid">
            {faqData.slice(0, 4).map((faq, index) => (
              <button
                key={index}
                className="suggestion-btn"
                onClick={() => handleSuggestionClick(faq.question)}
              >
                {faq.question}
              </button>
            ))}
          </div>
        </div>
      )}
      
      <div className="input-container">
        <input
          ref={inputRef}
          type="text"
          className="chat-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Type your question..."
          aria-label="Type your message"
          autoFocus
        />
        <button 
          className="send-button"
          onClick={handleSend}
          disabled={!inputValue.trim() || isBotTyping}
          aria-label="Send message"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

// Optimized message component
const MessageItem = React.memo(({ msg, formatTime, isNew }) => {
  // Simple link detection and formatting
  const formatMessage = useCallback((text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.split(urlRegex).map((part, i) => 
      i % 2 === 1 ? (
        <a 
          key={i} 
          href={part} 
          target="_blank" 
          rel="noopener noreferrer"
          className="message-link"
        >
          {part}
        </a>
      ) : (
        part
      )
    );
  }, []);

  return (
    <div 
      className={`message ${msg.sender}-message ${isNew ? 'highlight' : ''}`}
    >
      <div className="message-content">{formatMessage(msg.text)}</div>
      <div className="message-timestamp">
        {formatTime(msg.timestamp)}
      </div>
    </div>
  );
});

export default Chatbot;