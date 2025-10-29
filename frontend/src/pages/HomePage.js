import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../pages/auth/styles/homePage.css';
import { FaTwitter, FaLinkedin, FaFacebook, FaYoutube } from "react-icons/fa";


import { FaBalanceScale, FaQuestionCircle, FaEnvelope, FaBars, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';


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

  // Add two more hackathons to the existing array
  const hackathons = [
    {
      title: 'Social Summer of Code (SSoC) 2025',
      date: 'Aug 30 2025',
      startDate: 'Aug 1 2025',
      endDate: 'Aug 30 2025',
      desc: 'Register Now',
      image: '/images/01.avif',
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
      image: '/images/02.jpg',
      path: '/hackathons/web3',
      description: 'Explore the future of decentralized applications. Build on blockchain and win amazing prizes!'
    },
    {
      title: 'AI Innovate',
      date: 'Sep 15 2025',
      startDate: 'Sep 1 2025',
      endDate: 'Sep 15 2025',
      desc: 'Register Now',
      image: '/images/03.jpg',
      path: '/hackathons/ai',
      description: 'Create intelligent solutions using machine learning and AI. Transform industries with your innovations.'
    },
    {
      title: 'Games Jam',
      date: 'Oct 10 2025',
      startDate: 'Sep 20 2025',
      endDate: 'Oct 10 2025',
      desc: 'Register Now',
      image: '/images/04.jpg',
      path: '/hackathons/games',
      description: 'Design and develop the next generation of gaming experiences. From concept to playable prototype.'
    },
    // New Hackathons
    {
      title: 'FinTech Challenge',
      date: 'Nov 15 2025',
      startDate: 'Nov 1 2025',
      endDate: 'Nov 15 2025',
      desc: 'Register Now',
      image: '/images/05.jpg',
      path: '/hackathons/fintech',
      description: 'Revolutionize the financial industry with cutting-edge technology solutions and innovative approaches.'
    },
    {
      title: 'HealthTech Hack',
      date: 'Dec 10 2025',
      startDate: 'Dec 1 2025',
      endDate: 'Dec 10 2025',
      desc: 'Register Now',
      image: '/images/06.jpg',
      path: '/hackathons/healthtech',
      description: 'Build technologies that improve healthcare access, delivery, and outcomes for everyone.'
    }
  ];

  const tracks = [
    { title: 'AI & Machine Learning', desc: 'Build intelligent systems that learn and adapt.', color: '#6C63FF' },
    { title: 'Web3 & Blockchain', desc: 'Create decentralized applications of the future.', color: '#FF6584' },
    { title: 'Sustainability Tech', desc: 'Develop solutions for a greener planet.', color: '#48BB78' },
     {
    title: "Blockchain Revolution",
    desc: "Build decentralized applications, smart contracts, and explore Web3 technologies",
    color: "#9b59b6" // Purple
  },
  {
    title: "AI & Machine Learning",
    desc: "Create intelligent solutions using neural networks, NLP, and predictive models",
    color: "#3498db" // Blue
  },
  {
    title: "Cybersecurity Frontier",
    desc: "Develop tools for threat detection, encryption, and digital privacy",
    color: "#e74c3c" // Red
  },
  {
    title: "Cloud & DevOps",
    desc: "Build scalable cloud infrastructure and automate deployment pipelines",
    color: "#f39c12" // Orange
  },
  {
    title: "IoT & Embedded Systems",
    desc: "Connect physical devices and create smart hardware solutions",
    color: "#2ecc71" // Green
  },
  {
    title: "AR/VR Experiences",
    desc: "Design immersive realities for gaming, education, and enterprise",
    color: "#1abc9c" // Teal
  },

  ];

  // Rotate featured hackathon every 5 seconds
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
          // Animate stats counting
          const durations = [2000, 1800, 1600, 2200];
          const finalValues = [500, 20, 10, 48];
          
          finalValues.forEach((value, index) => {
            let start = 0;
            const increment = value / (durations[index] / 16);
            const timer = setInterval(() => {
              start += increment;
              if (start >= value) {
                clearInterval(timer);
                setAnimatedStats(prev => ({
                  ...prev,
                  [Object.keys(prev)[index]]: value
                }));
              } else {
                setAnimatedStats(prev => ({
                  ...prev,
                  [Object.keys(prev)[index]]: Math.ceil(start)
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

  return (
    <div className="tech-homepage">
      {/* Enhanced Glassmorphism Navbar with Gradient */}
      

      {/* Particle Background Hero Section with Animated Gradient */}
      <header className="tech-hero">
        <div className="animated-gradient"></div>
        <div className="particles">
          {[...Array(30)].map((_, i) => (
            <motion.div 
              key={i} 
              className="particle"
              initial={{ 
                opacity: 0,
                scale: 0.5
              }}
              animate={{ 
                opacity: [0, 1, 0],
                scale: [0.5, 1.5, 1]
              }}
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
            <span className="rainbow-anim-bold">BUILD</span> <span className='rainbow-anim-soft'>THE FUTURE</span> 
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
              aria-label="Join Now"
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

      {/* Animated Stats Section with Counting Effect */}
      <section className="tech-stats" ref={statsRef} aria-label="Hackathon stats">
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

      {/* Glassmorphism About Section */}
     <section className="tech-about" id="whatisaquahack" aria-label="About AquaHack">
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
       AquaHack is a student-first platform that simplifies organizing and joining hackathons in colleges — fast, smooth, and interactive.
        <br /><br />
          With smart dashboards, team creation, live leaderboards, and auto-evaluation, AquaHack turns hackathons into a modern digital experience.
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
      <div className="ai-hackathon-image">
        {/* <div className="ai-glowing-frame"> */}
          
          <img 
           src="/images/about.jpg" 
            className="ai-image"
          />
          {/* <div className="ai-connection-dots">
            {[...Array(12)].map((_, i) => (
              <motion.div 
                key={i}
                className="connection-dot"
                animate={{ 
                  opacity: [0.3, 1, 0.3],
                  scale: [0.8, 1.2, 0.8]
                }}
                transition={{ 
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.1
                }}
              />
            ))}
          </div> */}
        {/* </div> */}
      </div>
    </motion.div>
  </div>
</section>

     {/* Hackathons Section - Without Animations */}
      <section className="tech-hackathons" id="hackathons" aria-label="Upcoming hackathons">
        {/* <h2>Upcoming <span className="tech-gradient">Hackathons</span></h2> */}
       <h2 className="tech-heading-gradient">UPCOMING <span className="rainbow-anim-bold">Hackathons</span></h2>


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
              style={{ height: '550px' }}
            >
              {idx === featuredHackathon && (
                <div className="featured-badge">
                  🔥 Featured
                </div>
              )}
              
              <div
                className="hack-card-image"
                style={{ backgroundImage: `url(${hack.image})` }}
                aria-hidden="true"
              ></div>
              
              <div className="hack-card-caption">
                <h3>{hack.title}</h3>
                
                {/* <div className="hack-card-dates">
                  <div className="date-item">
                    <span className="date-label">Start</span>
                    <span className="date-value">{hack.startDate}</span>
                  </div>
                  <div className="date-item">
                    <span className="date-label">End</span>
                    <span className="date-value">{hack.endDate}</span>
                  </div>
                </div> */}
                
                <p className="hack-card-description">{hack.description}</p>
                
                <div className="register-container">
                  <p
                    className="register-text"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(hack.path);
                    }}
                  >
                    {hack.desc} →
                  </p>
                  
                  {/* <div className="countdown-timer">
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
                  </div> */}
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

      {/* 3D Card Tracks Section with Enhanced Animations */}
      <section className="tech-tracks" id="tracks" aria-label="Hack tracks">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span style={{ color: "#00ff88" }}>Hack</span> <span className="tech-gradient rainbow-text">Tracks</span>
        </motion.h2>
        
        <div className="tech-track-cards">
          {tracks.map((track, idx) => (
            <motion.div 
              key={idx}
              className="tech-track-card"
              style={{ "--card-color": track.color }}
              whileHover={{ 
                y: -15,
                boxShadow: `0 10px 30px ${track.color}80`
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <h3>{track.title}</h3>
              <p>{track.desc}</p>
              <div className="track-glow"></div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Enhanced Footer with Gradient */}
   
    </div>
  );
};
export default HomePage;