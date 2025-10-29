// Footer.js
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Footer.css';
// import'.Footer.css';

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="reskill-footer">
      {/* Wave Divider */}
      <div className="wave-divider">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path fill="rgba(10,12,27,0.9)" fillOpacity="1" d="M0,160L48,165.3C96,171,192,181,288,197.3C384,213,480,235,576,218.7C672,203,768,149,864,138.7C960,128,1056,160,1152,165.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
      
      <div className="footer-container">
        {/* Contact Info */}
        <div className="footer-section contact-info">
          <div className="logo-container">
            <span className="footer-logo">
              <span className="rainbow-text">AQUA</span>HACK
            </span>
            <div className="tagline">Empowering Student Innovators</div>
          </div>
          <p>For any queries or requests, feel free to reach out using the email below or via the connect button.</p>
          <div className="footer-location">
            <h4>India</h4>
            <div className="contact-item">
              <div className="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"/>
                </svg>
              </div>
              <p>Lal Phatak Near ITBP Camp, Haldwani</p>
            </div>
            <div className="contact-item">
              <div className="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </div>
              <p>pal028696@gmail.com</p>
            </div>
            <div className="contact-item">
              <div className="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
                </svg>
              </div>
              <p>+91 6395074508</p>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section quick-links">
          <h4>Quick Links</h4>
          <ul>
            {['About', 'Tracks', 'Schedule', 'FAQ', 'Community', 'Sponsors', 'Gallery', 'Contact'].map((item, index) => (
              <motion.li 
                key={index}
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <a href={`#${item.toLowerCase()}`}>{item}</a>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Hackathons */}
        <div className="footer-section hackathons">
          <h4>Featured Hackathons</h4>
          <ul>
            {['MSHACK', 'Vistara Hackathon', 'Ideathon', 'Microsoft Code for future', 'Assocham Launchpad', 'Green Charcoal Hackathon', 'AI Innovate', 'Web3 Charcha'].map((hack, index) => (
              <motion.li 
                key={index}
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <a href="#">{hack}</a>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Social Media & Newsletter */}
        <div className="footer-section social">
          <h4>Stay Connected</h4>
          <div className="social-icons">
            {[
              { icon: 'twitter', color: '#1DA1F2' },
              { icon: 'linkedin', color: '#0077B5' },
              { icon: 'facebook', color: '#1877F2' },
              { icon: 'youtube', color: '#FF0000' },
              { icon: 'instagram', color: '#E1306C' },
              { icon: 'github', color: '#333' }
            ].map((social, index) => (
              <motion.a 
                key={index}
                href="#"
                aria-label={social.icon}
                className="social-icon"
                whileHover={{ 
                  y: -5,
                  scale: 1.1,
                  background: `radial-gradient(circle at center, ${social.color} 0%, ${social.color}00 70%)`
                }}
                whileTap={{ scale: 0.9 }}
                style={{ '--social-color': social.color }}
              >
                <div className={`icon ${social.icon}`}></div>
              </motion.a>
            ))}
          </div>
          
          <motion.button
            whileHover={{ 
              scale: 1.05,
              background: "linear-gradient(45deg, #5865F2, #EB459E)"
            }}
            whileTap={{ scale: 0.95 }}
            className="discord-button"
            aria-label="Join Discord"
          >
            <div className="discord-icon"></div>
            Join Our Discord
          </motion.button>
          
          <div className="newsletter">
            <h4>Subscribe to Newsletter</h4>
            <p>Get updates on upcoming hackathons</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your email address" />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="subscribe-btn"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <div className="copyright">
            © 2025 Copyright: AquaHack | Designed with ❤️ for Innovators
          </div>
          <div className="legal-links">
            <a href="/Privacy">Privacy Policy</a>
            <a href="/Terms">Terms of Service</a>
            <a href="/Code">Code of Conduct</a>
          </div>
        </div>
      </div>
      
      {/* Back to Top Button */}
      <motion.button 
        className={`back-to-top ${isVisible ? 'visible' : ''}`}
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Back to top"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M7 14l5-5 5 5z"/>
        </svg>
      </motion.button>
    </footer>
  );
};

export default Footer;