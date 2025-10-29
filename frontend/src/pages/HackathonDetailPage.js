// src/components/HackathonDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const hackathonData = {
   ssoc: {
    id: 'ssoc',
    title: 'Social Summer of Code (SSoC) 2025',
    description: 'A 30-day intensive open source program with mentorship, workshops, and prizes. Get hands-on experience with real-world projects under expert guidance. Perfect for students starting their open source journey.',
    startDate: 'Aug 1 2025',
    endDate: 'Aug 30 2025',
    image: '/images/03.jpg',
    technologies: ['Git', 'GitHub', 'React', 'Node.js', 'Open Source'],
    prizes: '$10,000 in prizes · Swag Kits · Internship Opportunities',
    level: 'Beginner Friendly',
    participants: '1000+',
    mentors: '50+ Industry Experts',
    tags: ['Open Source', 'Mentorship', 'Beginner Friendly'],
    status: 'upcoming'
  },
  web3: {
    id: 'web3',
    title: 'Web3 pe Charcha!',
    description: 'Dive deep into Web3 technologies. Learn blockchain fundamentals, build decentralized apps, and participate in innovative challenges. Connect with blockchain enthusiasts and industry leaders.',
    startDate: 'Jul 1 2025',
    endDate: 'Jul 26 2025',
    image: '/images/web3.jpg',
    technologies: ['Blockchain', 'Solidity', 'Ethereum', 'Web3.js', 'Smart Contracts'],
    prizes: '5 ETH · Exclusive NFTs · Developer Toolkits',
    level: 'Intermediate',
    participants: '500+',
    mentors: '30+ Web3 Pioneers',
    tags: ['Web3', 'Blockchain', 'Intermediate'],
    status: 'live'
  },
  ai: {
    id: 'ai',
    title: 'AI Innovate',
    description: 'Build cutting-edge AI solutions to real-world problems. Participate in workshops on ML models, neural networks, and data processing. Showcase your projects to industry leaders.',
    startDate: 'Sep 1 2025',
    endDate: 'Sep 15 2025',
    image: '/images/ai.jpg',
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'Computer Vision', 'NLP'],
    prizes: '$8,000 in prizes · Cloud Credits · Research Grants',
    level: 'Advanced',
    participants: '700+',
    mentors: '40+ AI Researchers',
    tags: ['AI/ML', 'Data Science', 'Advanced'],
    status: 'upcoming'
  },
  games: {
    id: 'games',
    title: 'Games Jam',
    description: 'Create exciting games in a collaborative environment. Learn game design principles, physics engines, and multiplayer integration. Compete for prizes and publishing opportunities.',
    startDate: 'Sep 20 2025',
    endDate: 'Oct 10 2025',
    image: '/images/games.jpg',
    technologies: ['Unity', 'C#', 'Blender', 'Game Design', 'AR/VR'],
    prizes: 'Gaming Consoles · Steam Publishing · $5,000 Prize Pool',
    level: 'All Levels',
    participants: '300+',
    mentors: '25+ Game Dev Veterans',
    tags: ['Game Dev', 'AR/VR', 'All Levels'],
    status: 'upcoming'
  },
};

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      when: "beforeChildren"
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } }
};

const scaleUp = {
  hidden: { scale: 0.95, opacity: 0 },
  visible: { 
    scale: 1, 
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" }
  }
};

const staggerChildren = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function HackathonDetailPage() {
  const { hackId } = useParams();
  const navigate = useNavigate();
  const hackathon = hackathonData[hackId];
  const [timeLeft, setTimeLeft] = useState({});
  const [status, setStatus] = useState('');
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  useEffect(() => {
    if (!hackathon) return;
    
    const calculateTimeLeft = () => {
      const now = new Date();
      const start = new Date(hackathon.startDate);
      const end = new Date(hackathon.endDate);
      
      if (now < start) {
        const diff = start - now;
        setStatus('Upcoming');
        return {
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60)
        };
      } else if (now <= end) {
        const diff = end - now;
        setStatus('Live Now');
        return {
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60)
        };
      } else {
        setStatus('Completed');
        return {};
      }
    };

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    // Initial calculation
    setTimeLeft(calculateTimeLeft());

    return () => clearInterval(timer);
  }, [hackathon]);

  const handleRegister = () => {
    navigate(`/register/${hackId}`, { state: { hackathon } });
  };

  const handleShare = () => {
    setIsSharing(true);
    if (navigator.share) {
      navigator.share({
        title: hackathon.title,
        text: hackathon.description,
        url: window.location.href
      }).catch(() => {
        copyToClipboard();
      }).finally(() => setIsSharing(false));
    } else {
      copyToClipboard();
      setIsSharing(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard!');
  };

  const handleAddToCalendar = () => {
    const start = new Date(hackathon.startDate);
    const end = new Date(hackathon.endDate);
    
    const formatDate = (date) => {
      return date.toISOString().replace(/-|:|\.\d+/g, '');
    };

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `DTSTART:${formatDate(start)}`,
      `DTEND:${formatDate(end)}`,
      `SUMMARY:${hackathon.title}`,
      `DESCRIPTION:${hackathon.description.replace(/\n/g, '\\n')}`,
      `URL:${window.location.href}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `${hackathon.id}-hackathon.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Animation for time units
  const TimeUnit = ({ value, unit }) => (
    <motion.div
      key={`${unit}-${value}`}
      className="time-unit"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
    >
      <span className="value">{value}</span>
      <span className="label">{unit}</span>
    </motion.div>
  );

  if (!hackathon) {
    return (
      <div className="not-found">
        <h2>Hackathon Not Found</h2>
        <button onClick={() => navigate('/')}>
          Browse Hackathons
        </button>
      </div>
    );
  }

  const renderTimer = () => {
    if (status === 'Completed') {
      return (
        <motion.div 
          className="timer completed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <span>This hackathon has ended</span>
        </motion.div>
      );
    }

    return (
      <motion.div 
        className={`timer ${status === 'Live Now' ? 'live' : 'upcoming'}`}
        variants={scaleUp}
        initial="hidden"
        animate="visible"
      >
        <motion.div 
          className="status-badge"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span>{status}</span>
        </motion.div>
        <div className="time-grid">
          {timeLeft.days !== undefined && <TimeUnit value={timeLeft.days} unit="days" />}
          {timeLeft.hours !== undefined && <TimeUnit value={timeLeft.hours} unit="hours" />}
          {timeLeft.minutes !== undefined && <TimeUnit value={timeLeft.minutes} unit="minutes" />}
          {timeLeft.seconds !== undefined && <TimeUnit value={timeLeft.seconds} unit="seconds" />}
        </div>
        <motion.div 
          className="time-message"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {status === 'Live Now' 
            ? 'Hackathon ends in' 
            : 'Registration closes in'}
        </motion.div>
      </motion.div>
    );
  };

  const renderProgressBar = () => {
    if (status === 'Completed' || status === 'Upcoming') return null;
    
    const now = new Date();
    const start = new Date(hackathon.startDate);
    const end = new Date(hackathon.endDate);
    const totalDuration = end - start;
    const elapsed = now - start;
    const progress = Math.min(100, Math.max(0, (elapsed / totalDuration) * 100));
    
    return (
      <motion.div 
        className="progress-container"
        initial={{ width: 0 }}
        animate={{ width: '100%' }}
        transition={{ duration: 0.8 }}
      >
        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        <div className="progress-labels">
          <span>{hackathon.startDate}</span>
          <span>{hackathon.endDate}</span>
        </div>
      </motion.div>
    );
  };

  return (
    <motion.div 
      className="hackathon-detail-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="header">
        <div className="header-buttons">
          <motion.button 
            onClick={() => navigate(-1)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="back-button"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
            </svg>
            Back
          </motion.button>
          
          <div className="action-buttons">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleShare}
              className="share-button"
              disabled={isSharing}
            >
              {isSharing ? 'Sharing...' : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/>
                  </svg>
                  Share
                </>
              )}
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCalendar}
              className="calendar-button"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/>
              </svg>
              Calendar
            </motion.button>
          </div>
        </div>
      </div>

      <motion.div 
        className="detail-card"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div 
          className={`image-container ${isImageLoaded ? 'loaded' : ''}`}
          variants={fadeIn}
        >
          {!isImageLoaded && (
            <motion.div 
              className="skeleton-loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          )}
          <motion.img
            src={hackathon.image}
            alt={hackathon.title}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ 
              opacity: isImageLoaded ? 1 : 0,
              scale: isImageLoaded ? 1 : 1.1 
            }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            onLoad={() => setIsImageLoaded(true)}
          />
          <motion.div 
            className="image-overlay"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {hackathon.title}
            </motion.h1>
            <div className="tags">
              {hackathon.tags.map((tag, index) => (
                <motion.span 
                  key={index} 
                  className="tag"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <div className="content">
          {renderTimer()}
          {renderProgressBar()}

          <motion.div 
            className="details-grid"
            variants={staggerChildren}
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              className="detail-box"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <h3>Date & Time</h3>
              <p><span>Starts:</span> {hackathon.startDate}</p>
              <p><span>Ends:</span> {hackathon.endDate}</p>
            </motion.div>
            
            <motion.div 
              className="detail-box"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <h3>Event Details</h3>
              <p><span>Level:</span> {hackathon.level}</p>
              <p><span>Participants:</span> {hackathon.participants}</p>
              <p><span>Mentors:</span> {hackathon.mentors}</p>
            </motion.div>
          </motion.div>

          <motion.div 
            className="description"
            variants={itemVariants}
          >
            <h2>Description</h2>
            <p>{hackathon.description}</p>
          </motion.div>

          <motion.div 
            className="prizes"
            variants={itemVariants}
          >
            <h2>Prizes</h2>
            <div className="prize-content">
              {hackathon.prizes}
            </div>
          </motion.div>

          <motion.div 
            className="technologies"
            variants={staggerChildren}
            initial="hidden"
            animate="visible"
          >
            <h2>Technologies</h2>
            <div className="tech-tags">
              {hackathon.technologies.map((tech, index) => (
                <motion.span 
                  key={index} 
                  className="tech-tag"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="action"
            variants={itemVariants}
          >
            <motion.button
              onClick={handleRegister}
              disabled={status === 'Completed'}
              className={status === 'Completed' ? 'disabled' : ''}
              whileHover={{ 
                scale: status === 'Completed' ? 1 : 1.05,
                y: status === 'Completed' ? 0 : -3
              }}
              whileTap={{ scale: status === 'Completed' ? 1 : 0.95 }}
            >
              {status === 'Completed' ? 'Event Ended' : 'Register Now'}
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
      
      {/* Footer Section is commented out */}
      
      <style jsx>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        .hackathon-detail-page {
          background: linear-gradient(135deg, #f5f7fa 0%, #e4e7f1 100%);
          min-height: 100vh;
          padding: 20px;
          color: #2d3748;
          display: flex;
          flex-direction: column;
        }
        
        .header {
          max-width: 1200px;
          margin: 0 auto 20px;
          width: 100%;
        }
        
        .header-buttons {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
        }
        
        .back-button, .share-button, .calendar-button {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #f1f5f9;
          border: none;
          border-radius: 8px;
          color: #4a5568;
          font-size: 16px;
          font-weight: 500;
          cursor: pointer;
          padding: 10px 15px;
          transition: all 0.3s ease;
          box-shadow: 0 2px 5px rgba(0,0,0,0.05);
        }
        
        .back-button:hover, .share-button:hover, .calendar-button:hover {
          background: #e2e8f0;
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
        
        .back-button svg, .share-button svg, .calendar-button svg {
          width: 20px;
          height: 20px;
        }
        
        .action-buttons {
          display: flex;
          gap: 10px;
        }
        
        .detail-card {
          max-width: 1200px;
          margin: 0 auto;
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          animation: fadeIn 0.6s ease-out;
          flex: 1;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .image-container {
          position: relative;
          height: 350px;
          background: #e2e8f0;
          overflow: hidden;
        }
        
        .image-container.loaded img {
          opacity: 1;
        }
        
        .image-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: opacity 0.5s ease;
          opacity: 0;
        }
        
        .skeleton-loader {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }
        
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        
        .image-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 30px;
          background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%);
          color: white;
        }
        
        .image-overlay h1 {
          font-size: 2.5rem;
          margin-bottom: 15px;
          text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        
        .tags {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        
        .tag {
          background: rgba(99, 102, 241, 0.9);
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 500;
        }
        
        .content {
          padding: 30px;
        }
        
        .timer {
          border-radius: 12px;
          padding: 20px;
          margin-bottom: 30px;
          text-align: center;
          color: white;
          position: relative;
          overflow: hidden;
        }
        
        .timer.live {
          background: linear-gradient(135deg, #ff416c, #ff4b2b);
          animation: pulse 2s infinite;
        }
        
        .timer.upcoming {
          background: linear-gradient(135deg, #11998e, #38ef7d);
          animation: gentlePulse 4s infinite;
        }
        
        .timer.completed {
          background: linear-gradient(135deg, #4b6cb7, #182848);
        }
        
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(255, 75, 43, 0.4); }
          70% { box-shadow: 0 0 0 12px rgba(255, 75, 43, 0); }
          100% { box-shadow: 0 0 0 0 rgba(255, 75, 43, 0); }
        }
        
        @keyframes gentlePulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.01); }
          100% { transform: scale(1); }
        }
        
        .status-badge {
          display: inline-block;
          background: rgba(255, 255, 255, 0.2);
          padding: 5px 15px;
          border-radius: 20px;
          margin-bottom: 15px;
          font-weight: bold;
          font-size: 1.1rem;
          backdrop-filter: blur(4px);
          transform-origin: center;
        }
        
        .time-grid {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin: 15px 0;
          flex-wrap: wrap;
        }
        
        .time-unit {
          display: flex;
          flex-direction: column;
          align-items: center;
          min-width: 70px;
        }
        
        .time-unit .value {
          font-size: 2.5rem;
          font-weight: 700;
          line-height: 1;
        }
        
        .time-unit .label {
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          opacity: 0.9;
        }
        
        .time-message {
          font-size: 1.1rem;
          margin-top: 10px;
        }
        
        .progress-container {
          width: 100%;
          height: 8px;
          background: rgba(255,255,255,0.2);
          border-radius: 4px;
          overflow: hidden;
          margin-top: 20px;
          position: relative;
        }
        
        .progress-bar {
          height: 100%;
          background: white;
          border-radius: 4px;
          transition: width 0.5s ease;
        }
        
        .progress-labels {
          display: flex;
          justify-content: space-between;
          margin-top: 8px;
          font-size: 0.85rem;
          opacity: 0.8;
        }
        
        .details-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }
        
        .detail-box {
          background: #f8fafc;
          border-radius: 12px;
          padding: 20px;
          border-left: 4px solid #6366f1;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .detail-box:hover {
          transform: translateY(-5px);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
        }
        
        .detail-box h3 {
          font-size: 1.2rem;
          margin-bottom: 15px;
          color: #4a5568;
          border-bottom: 1px solid #e2e8f0;
          padding-bottom: 10px;
        }
        
        .detail-box p {
          margin: 8px 0;
          font-size: 1rem;
          color: #4a5568;
        }
        
        .detail-box span {
          font-weight: 600;
          color: #2d3748;
        }
        
        .description, .prizes, .technologies {
          margin-bottom: 30px;
        }
        
        .description h2, .prizes h2, .technologies h2 {
          font-size: 1.5rem;
          margin-bottom: 15px;
          color: #2d3748;
          position: relative;
          padding-bottom: 8px;
        }
        
        .description h2::after, .prizes h2::after, .technologies h2::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 60px;
          height: 3px;
          background: #6366f1;
          border-radius: 3px;
        }
        
        .description p {
          font-size: 1.1rem;
          line-height: 1.6;
          color: #4a5568;
        }
        
        .prize-content {
          background: #f0f9ff;
          border-left: 4px solid #0ea5e9;
          padding: 15px 20px;
          border-radius: 8px;
          font-size: 1.1rem;
          font-weight: 500;
          color: #0c4a6e;
        }
        
        .tech-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        
        .tech-tag {
          background: #e0e7ff;
          color: #4f46e5;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.95rem;
          font-weight: 500;
          transition: all 0.3s ease;
        }
        
        .tech-tag:hover {
          background: #c7d2fe;
          transform: translateY(-2px);
        }
        
        .action {
          display: flex;
          justify-content: center;
          margin-top: 20px;
        }
        
        .action button {
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: white;
          border: none;
          padding: 15px 45px;
          font-size: 1.1rem;
          font-weight: 600;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);
        }
        
        .action button:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 20px rgba(99, 102, 241, 0.4);
        }
        
        .action button:disabled, .action button.disabled {
          background: linear-gradient(135deg, #94a3b8, #64748b);
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }
        
        .action button:active {
          transform: translateY(1px);
        }
        
        .not-found {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100vh;
          text-align: center;
          padding: 20px;
        }
        
        .not-found h2 {
          font-size: 2rem;
          margin-bottom: 20px;
          color: #2d3748;
        }
        
        .not-found button {
          background: #6366f1;
          color: white;
          border: none;
          padding: 12px 30px;
          font-size: 1rem;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.3s ease;
        }
        
        .not-found button:hover {
          background: #4f46e5;
        }
        
        @media (max-width: 768px) {
          .image-overlay h1 {
            font-size: 1.8rem;
          }
          
          .time-grid {
            gap: 10px;
          }
          
          .time-unit {
            min-width: 60px;
          }
          
          .time-unit .value {
            font-size: 1.8rem;
          }
          
          .header-buttons {
            flex-direction: column;
            align-items: flex-start;
          }
          
          .action-buttons {
            width: 100%;
            justify-content: flex-start;
          }
        }
        
        @media (max-width: 480px) {
          .content {
            padding: 20px;
          }
          
          .image-container {
            height: 250px;
          }
          
          .image-overlay {
            padding: 20px;
          }
          
          .image-overlay h1 {
            font-size: 1.5rem;
          }
          
          .time-grid {
            gap: 5px;
          }
          
          .time-unit {
            min-width: 50px;
          }
          
          .time-unit .value {
            font-size: 1.5rem;
          }
          
          .time-unit .label {
            font-size: 0.75rem;
          }
          
          .action button {
            width: 100%;
            padding: 15px;
          }
        }
      `}</style>
    </motion.div>
  );
}