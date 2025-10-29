// Navbar.js
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  // Same page smooth scroll
  const smoothScrollToSection = (e, sectionId) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: sectionId } });
    } else {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav
      className={`tech-nav ${scrolled ? 'scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`}
      aria-label="Main navigation"
    >
      <div className="tech-nav-container">

        {/* Logo */}
        <div className="tech-logo">
          <NavLink to="/" onClick={() => setIsMenuOpen(false)}>
            <span className="glow rainbow-text">AQUA</span>HACK 2025
          </NavLink>
        </div>

        {/* Mobile Toggle */}
        <div
          className="mobile-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* Links */}
        <div className={`nav-links ${isMenuOpen ? 'show' : ''}`}>
          {/* About → homepage section */}
          <a href="#whatisaquahack" onClick={(e) => smoothScrollToSection(e, 'whatisaquahack')}>
            About
          </a>

          {/* Tracks */}
          <a href="#tracks" onClick={(e) => smoothScrollToSection(e, 'tracks')}>
            Tracks
          </a>

          {/* Creator → Team page with smooth scroll */}
          <a
            href="/about-us"
            onClick={(e) => {
              e.preventDefault();
              navigate("/about-us", { state: { scrollTo: "team" } });
              setIsMenuOpen(false);
            }}
          >
            Creator
          </a>

          {/* FAQ */}
          <NavLink to="/faq" onClick={() => setIsMenuOpen(false)}>
            FAQ
          </NavLink>
        </div>

        {/* Buttons */}
        <div className="tech-nav-buttons">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleNavClick('/login')}
            className="home-button login-btn gradient-btn"
            aria-label="Login"
          >
            Login
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 15px #ff00c8' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleNavClick('/register')}
            className="home-button register-btn gradient-btn-pink"
            aria-label="Register"
          >
            Register
          </motion.button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
