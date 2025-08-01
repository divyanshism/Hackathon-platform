import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './auth/styles/homePage.css';
import { FaBars, FaTimes } from 'react-icons/fa';
import { motion } from 'framer-motion';

const HomePage = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [featuredHackathon, setFeaturedHackathon] = useState(0);
  const statsRef = useRef(null);
  const [animatedStats, setAnimatedStats] = useState({
    hackers: 0,
    hackathons: 0,
    teams: 0,
    projects: 0
  });

  const hackathons = [
    {
      title: 'Social Summer of Code (SSoC) 2025',
      date: 'Aug 30 2025',
      startDate: 'Aug 1 2025',
      endDate: 'Aug 30 2025',
      desc: 'Register Now',
      image: '/images/ssoc.jpg',
      path: '/hackathons/ssoc',
      featured: true,
      description: 'Join the biggest summer coding event of the year! Collaborate, create, and innovate with developers worldwide.'
    },
    {
      title: 'Web3 pe Charcha!',
      date: 'Jul 26 2025',
      startDate: 'Jul 1 2025',
      endDate: 'Jul 26 2025',
      desc: 'Register Now',
      image: '/images/web3.jpg',
      path: '/hackathons/web3',
      description: 'Explore the future of decentralized applications. Build on blockchain and win amazing prizes!'
    },
    {
      title: 'AI Innovate',
      date: 'Sep 15 2025',
      startDate: 'Sep 1 2025',
      endDate: 'Sep 15 2025',
      desc: 'Register Now',
      image: '/images/ai.jpg',
      path: '/hackathons/ai',
      description: 'Create intelligent solutions using machine learning and AI. Transform industries with your innovations.'
    },
    {
      title: 'Games Jam',
      date: 'Oct 10 2025',
      startDate: 'Sep 20 2025',
      endDate: 'Oct 10 2025',
      desc: 'Register Now',
      image: '/images/games.jpg',
      path: '/hackathons/games',
      description: 'Design and develop the next generation of gaming experiences. From concept to playable prototype.'
    },
    {
      title: 'FinTech Challenge',
      date: 'Nov 15 2025',
      startDate: 'Nov 1 2025',
      endDate: 'Nov 15 2025',
      desc: 'Register Now',
      image: '/images/fintech.jpg',
      path: '/hackathons/fintech',
      description: 'Revolutionize the financial industry with cutting-edge technology solutions and innovative approaches.'
    },
    {
      title: 'HealthTech Hack',
      date: 'Dec 10 2025',
      startDate: 'Dec 1 2025',
      endDate: 'Dec 10 2025',
      desc: 'Register Now',
      image: '/images/healthtech.jpg',
      path: '/hackathons/healthtech',
      description: 'Build technologies that improve healthcare access, delivery, and outcomes for everyone.'
    }
  ];

  const tracks = [
    { title: 'AI & Machine Learning', desc: 'Build intelligent systems that learn and adapt.', color: '#6C63FF' },
    { title: 'Web3 & Blockchain', desc: 'Create decentralized applications of the future.', color: '#FF6584' },
    { title: 'Sustainability Tech', desc: 'Develop solutions for a greener planet.', color: '#48BB78' },
  ];

  // Rotate featured hackathon
  useEffect(() => {
    const interval = setInterval(() => {
      setFeaturedHackathon(prev => (prev + 1) % hackathons.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [hackathons.length]);

  // Scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Stats counter animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const durations = [2000, 1800, 1600, 2200];
          const finalValues = [500, 20, 10, 48];
          const statKeys = ['hackers', 'hackathons', 'teams', 'projects'];
          
          statKeys.forEach((key, index) => {
            let start = 0;
            const increment = finalValues[index] / (durations[index] / 16);
            const timer = setInterval(() => {
              start += increment;
              if (start >= finalValues[index]) {
                clearInterval(timer);
                setAnimatedStats(prev => ({
                  ...prev,
                  [key]: finalValues[index]
                }));
              } else {
                setAnimatedStats(prev => ({
                  ...prev,
                  [key]: Math.ceil(start)
                }));
              }
            }, 16);
          });
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isMenuOpen && !e.target.closest('.tech-nav')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  return (
    <div className="tech-homepage">
      {/* Skip to content link */}
      <a href="#main-content" className="skip-link">Skip to content</a>

      {/* Navbar */}
      <nav 
        className={`tech-nav ${scrolled ? 'scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`} 
        aria-label="Main navigation"
      >
        <div className="tech-nav-container">
          <div className="tech-logo">
            <span className="glow rainbow-text">AQUA</span>HACK 2025
          </div>
          
          <div 
            className="mobile-toggle" 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </div>
          
          <div className={`nav-links ${isMenuOpen ? 'show' : ''}`}>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#tracks" onClick={() => setIsMenuOpen(false)}>Tracks</a>
            <a href="#schedule" onClick={() => setIsMenuOpen(false)}>Schedule</a>
            <a href="#prizes" onClick={() => setIsMenuOpen(false)}>Prizes</a>
            <a href="#faq" onClick={() => setIsMenuOpen(false)}>FAQ</a>
          </div>
          
          <div className="tech-nav-buttons">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/login')} 
              className="home-button login-btn gradient-btn"
              aria-label="Login"
            >
              Login
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 0 15px #ff00c8" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/register')} 
              className="home-button register-btn gradient-btn-pink"
              aria-label="Register"
            >
              Register
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="tech-hero" id="main-content">
        <div className="animated-gradient"></div>
        <div className="particles">
          {[...Array(30)].map((_, i) => (
            <motion.div 
              key={i} 
              className="particle"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 1] }}
              transition={{ 
                duration: Math.random() * 5 + 3,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 10 + 5}px`,
                height: `${Math.random() * 10 + 5}px`,
                backgroundColor: `hsl(${Math.random() * 360}, 100%, 70%)`,
              }}
              aria-hidden="true"
            />
          ))}
        </div>
        
        <div className="tech-hero-content">
          <motion.h1 
            className="tech-hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
           <h2 className="blue-heading">
  <span className="blue-anim">BUILD</span> THE FUTURE
</h2>

          </motion.h1>
          
          <motion.p 
            className="tech-hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            48 Hours of Innovation with the Brightest Minds
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.button
              whileHover={{ 
                scale: 1.05,
                background: "linear-gradient(45deg, #ff00c8, #00ffff)",
                boxShadow: "0 0 20px #ff00c8"
              }}
              whileTap={{ scale: 0.95 }}
              className="cta-button"
              onClick={() => navigate('/register')}
              aria-label="Join AquaHack 2025"
            >
              Join Now ➜
            </motion.button>
          </motion.div>
        </div>
        
        <div className="tech-hero-animation" aria-hidden="true">
          <motion.div 
            className="tech-circle"
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <div className="tech-grid"></div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="tech-stats" ref={statsRef} aria-label="Hackathon statistics">
        <div className="tech-stat">
          <div className="tech-stat-number">{animatedStats.hackers}+</div>
          <div className="tech-stat-label">Registered Hackers</div>
        </div>
        <div className="tech-stat">
          <div className="tech-stat-number">{animatedStats.hackathons}+</div>
          <div className="tech-stat-label">Hackathons Hosted</div>
        </div>
        <div className="tech-stat">
          <div className="tech-stat-number">{animatedStats.teams}+</div>
          <div className="tech-stat-label">Teams formed</div>
        </div>
        <div className="tech-stat">
          <div className="tech-stat-number">{animatedStats.projects}</div>
          <div className="tech-stat-label">Projects Submitted</div>
        </div>
      </section>

      {/* About Section */}
      <section className="tech-about" id="about" aria-label="About AquaHack">
        <div className="tech-about-container">
          <motion.div 
            className="tech-about-content"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h2>What is <span className="tech-gradient rainbow-text">AquaHack</span>?</h2>
            <p>
              AquaHack is a student-centric hackathon management platform designed to simplify the organization and participation of hackathons within educational institutions. Whether you're a student eager to showcase your skills or an admin planning the next big coding challenge, AquaHack provides a seamless and interactive experience.
              <br /><br />
              With dedicated dashboards for admins and students, features like team creation, live leaderboards, feedback systems, and automated evaluation, AquaHack transforms traditional hackathons into a smart, digital-first experience.
              <br /><br />
              <motion.span 
                className="highlight"
                initial={{ backgroundPosition: "0%" }}
                animate={{ backgroundPosition: "100%" }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                Our mission is to empower student innovators, foster collaboration, and bring technology-driven competitions to life on campus with ease and style.
              </motion.span>
            </p>
          </motion.div>
          
          <motion.div 
            className="tech-about-image"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            aria-hidden="true"
          >
            <div className="hologram">
              <motion.div 
                className="hologram-inner"
                animate={{ 
                  rotate: 360,
                  background: [
                    "conic-gradient(#ff00c8, #00ffff, #ff00c8)",
                    "conic-gradient(#00ffff, #ff00c8, #00ffff)",
                  ]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Hackathons Section */}
      <section className="tech-hackathons" id="hackathons" aria-label="Upcoming hackathons">
        <h2 className="blue-gradient-text">Upcoming Hackathons</h2>

        <div className="tech-hackathons-container">
          {hackathons.map((hack, idx) => (
            <div
              key={idx}
              className={`hack-card ${idx === featuredHackathon ? 'featured-card' : ''}`}
              role="button"
              tabIndex={0}
              onClick={() => navigate(hack.path)}
              onKeyDown={(e) => e.key === 'Enter' && navigate(hack.path)}
              aria-label={`View details for ${hack.title}`}
            >
              {idx === featuredHackathon && (
                <div className="featured-badge" aria-hidden="true">
                  🔥 Featured
                </div>
              )}
              
              <div
                className="hack-card-image"
                style={{ backgroundImage: `url(${hack.image})` }}
                aria-label={`${hack.title} banner`}
                role="img"
              />
              
              <div className="hack-card-caption">
                <h3>{hack.title}</h3>
                
                <div className="hack-card-dates">
                  <div className="date-item">
                    <span className="date-label">Start</span>
                    <span className="date-value">{hack.startDate}</span>
                  </div>
                  <div className="date-item">
                    <span className="date-label">End</span>
                    <span className="date-value">{hack.endDate}</span>
                  </div>
                </div>
                
                <p className="hack-card-description">{hack.description}</p>
                
                <div className="register-container">
                  <button
                    className="register-text"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(hack.path);
                    }}
                    aria-label={`Register for ${hack.title}`}
                  >
                    {hack.desc} →
                  </button>
                  
                  <div className="countdown-timer" aria-label="Time remaining">
                    <div className="countdown-item">
                      <span className="countdown-value">15</span>
                      <span className="countdown-label">Days</span>
                    </div>
                    <div className="countdown-item">
                      <span className="countdown-value">08</span>
                      <span className="countdown-label">Hrs</span>
                    </div>
                    <div className="countdown-item">
                      <span className="countdown-value">42</span>
                      <span className="countdown-label">Min</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="hack-card-date">
                {hack.date}
                <div className="hack-card-dot"></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tracks Section */}
     <section className="tech-tracks" id="tracks" aria-label="Hackathon tracks">
  <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
  >
    <span style={{ color: "#00ff88" }}>Hack</span>{" "}
    <span className="tech-gradient rainbow-text">Tracks</span>
  </motion.h2>

  <div className="tech-track-cards">
    {tracks.map((track, idx) => (
      <motion.div
        key={idx}
        className="tech-track-card"
       // style={{ "--card-color": track.color }} // ✅ fixed this

        whileHover={{
          y: -15,
          boxShadow: `0 10px 30px ${track.color}80`,
        }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: idx * 0.1 }}
        viewport={{ once: true }}
        aria-label={`${track.title} track`}
      >
        <h3>{track.title}</h3>
        <p>{track.desc}</p>
        <div className="track-glow"></div>
      </motion.div>
    ))}
  </div>
</section>


      {/* Footer */}
      <footer className="reskill-footer" aria-label="Website footer">
        <div className="footer-container">
          <div className="footer-section contact-info">
            <div className="logo-container">
              <span className="footer-logo rainbow-text">AQUA</span>HACK
            </div>
            <p>For any queries or requests, feel free to reach out using the email below or via the connect button.</p>
            <div className="footer-location">
              <h4>India</h4>
              <p><strong>Address:</strong> Lal Phatak Near ITBP Camp</p>
              <p><strong>Email:</strong> pal028696@gmail.com</p>
              <p><strong>Phone No:</strong> +91 6395074508</p>
            </div>
          </div>

          <div className="footer-section quick-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#tracks">Tracks</a></li>
              <li><a href="#schedule">Schedule</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#">Community</a></li>
            </ul>
          </div>

          <div className="footer-section hackathons">
            <h4>Hackathons</h4>
            <ul>
              <li><a href="#">MSHACK</a></li>
              <li><a href="#">Vistara Hackathon</a></li>
              <li><a href="#">Ideathon</a></li>
              <li><a href="#">Microsoft Code for future</a></li>
              <li><a href="#">Assocham Launchpad</a></li>
              <li><a href="#">Green Charcoal Hackathon</a></li>
            </ul>
          </div>

          <div className="footer-section social">
            <h4>Follow Us:</h4>
            <div className="social-icons">
              <a href="#" aria-label="Twitter"><div className="social-icon twitter"></div></a>
              <a href="#" aria-label="LinkedIn"><div className="social-icon linkedin"></div></a>
              <a href="#" aria-label="Facebook"><div className="social-icon facebook"></div></a>
              <a href="#" aria-label="YouTube"><div className="social-icon youtube"></div></a>
            </div>
            <motion.button
              whileHover={{ 
                scale: 1.05,
                background: "linear-gradient(45deg, #5865F2, #EB459E)"
              }}
              whileTap={{ scale: 0.95 }}
              className="discord-button"
              aria-label="Join our Discord community"
            >
              Join Our Discord
            </motion.button>
          </div>
        </div>
        
        <div className="footer-bottom">
          © 2025 Copyright: AquaHack | Designed with ❤️ for Innovators
        </div>
      </footer>
    </div>
  );
};

export default HomePage;