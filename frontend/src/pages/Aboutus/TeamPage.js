import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./TeamPage.css";

import Navbar from "../Foot-nav/Navbar";
import Footer from "../Foot-nav/Footer";

import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaArrowDown,
} from "react-icons/fa";

const TeamPage = () => {
  const location = useLocation();

  // Scroll to target section if provided in location state
  useEffect(() => {
    if (location.state?.scrollTo) {
      const el = document.getElementById(location.state.scrollTo);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 300); // Delay to ensure element is rendered
      }
    }
  }, [location]);

  // Leader data
  const leader = {
    name: "Afshan Zameer Khan",
    role: "Mentor & Project Lead",
    bio: "Assistant Professor - AI & Data Science Department || Full Stack Python Trainer @Tutorac || Ex-Python Mentor @CodeYoung || Ex-Guest Lecturer @MJPRU || Ex-BBAU || Ex-Tech Mahindra",
    image:
      "https://media.licdn.com/dms/image/v2/D5603AQEfTvYYvP_kRw/profile-displayphoto-shrink_400_400/B56ZNu2B1WGoAk-/0/1732731478506?e=1763596800&v=beta&t=CyG2zyqEyPWB4FPX-djFCAHdO_2SnVeYsidonqbFTD8",
    socials: {
      instagram:
        "https://www.instagram.com/codehive_with_afshan?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
      linkedin: "https://www.linkedin.com/in/afshan29zameer",
      github: "https://github.com",
    },
  };

  // Team members data
  const teamMembers = [
  // 👩‍💻 Girls First
  {
    id: 1,
    name: "Prachi Sisoudiya",
    role: "Documentation Specialist",
    bio: "Handled all project documentation, including reports, research notes, — ensuring everything stays organized and professional.",
    image:
      "https://media.licdn.com/dms/image/v2/D4D03AQGEw3dw8oHJTw/profile-displayphoto-scale_400_400/B4DZfl.awnGsAg-/0/1751910095037?e=1763596800&v=beta&t=03EPsztB4VOXy_P_OcSCXonRLE38c-kxTr-3h64_1d0",
    socials: {
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
  },
  {
    id: 2,
    name: "Arbish Khan",
    role: "Frontend Developer",
    bio: "Worked on frontend development and project documentation, ensuring smooth UI and clear technical reports.",
    image:
      "https://media.licdn.com/dms/image/v2/D5603AQFBfQHWwVF10A/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1720172427603?e=2147483647&v=beta&t=4eb9wCrJnKI9ktT2FnH1WmE_xU-kxocQbUKKSHGbCyI",
    socials: {
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
  },

  // 👨‍💻 Boys Next
  {
    id: 3,
    name: "Divyansh Saxena",
    role: "Backend Developer",
    bio: "Built the backend and designed the project’s core architecture — making sure everything runs fast, stable, and smooth.",
    image:
      "https://media.licdn.com/dms/image/v2/D4D03AQG-87UOGIEh_Q/profile-displayphoto-shrink_400_400/B4DZXTgbFvHsAg-/0/1743010248179?e=1763596800&v=beta&t=cqL1ioSFdvuM6YbXZ0-pUMjU-e8Z2ktui6R09zA9y-g",
    socials: {
      facebook: "https://facebook.com",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
  },
  {
    id: 4,
    name: "Veerpal",
    role: "Frontend Developer",
    bio: "Built and designed the UI with a focus on clean visuals and smooth UX — also jumped into the backend when needed to keep everything flowing.",
    image:
      "https://media.licdn.com/dms/image/v2/D5603AQGJz8QgIb8zyA/profile-displayphoto-shrink_100_100/profile-displayphoto-shrink_100_100/0/1728867878392?e=1763596800&v=beta&t=xLrIV8DbsiHbumzaL0Pv1ksQJG0Cr-AzieDauHDuyqM",
    socials: {
      instagram: "https://instagram.com",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
  },
  {
    id: 5,
    name: "Aman Kumar Pal",
    role: "Backend Developer",
    bio: "Built the frontend and led the team to deliver a visually appealing and user-friendly interface.",
    image:
      "https://media.licdn.com/dms/image/v2/D4E35AQHn1kTz6lpdwA/profile-framedphoto-shrink_400_400/B4EZokkUIxIwAc-/0/1761550091104?e=1762336800&v=beta&t=_tPgMQ2jSe3vk_Wss8M7FEGeZcjJxayE9asT3k3Ynhw",
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      github: "https://github.com",
    },
  },
];


  // Social icon component
  const SocialIcon = ({ platform, url }) => {
    const icons = {
      facebook: <FaFacebook />,
      instagram: <FaInstagram />,
      linkedin: <FaLinkedin />,
      github: <FaGithub />,
    };

    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`social-icon ${platform}`}
      >
        {icons[platform]}
      </a>
    );
  };

  return (
    <div className="team-page">
      <Navbar />

      {/* Page Header */}
      <div className="team-header">
        <h1>Meet Our Team</h1>
        <p>
          At <strong>Our Company</strong>, we believe that success is built on
          the collective talent and dedication of exceptional individuals. Our
          team is driven by innovation, creativity, and a shared commitment to
          delivering impactful solutions that make a difference.
        </p>
      </div>

      {/* Leader Card */}
      <div className="leader-card" id="team">
        <div className="profile-image">
          <img src={leader.image} alt={leader.name} />
        </div>
        <h2>{leader.name}</h2>
        <h3>{leader.role}</h3>
        <p>{leader.bio}</p>
        <div className="social-icons">
          {Object.entries(leader.socials).map(([platform, url]) => (
            <SocialIcon key={platform} platform={platform} url={url} />
          ))}
        </div>
      </div>

      {/* Down Arrow */}
      <div className="hierarchy-indicator">
        <FaArrowDown />
      </div>

      {/* Team Grid */}
      <div className="team-grid">
        {teamMembers.map((member) => (
          <div key={member.id} className="member-card">
            <div className="profile-image">
              <img src={member.image} alt={member.name} />
            </div>
            <h3>{member.name}</h3>
            <h4>{member.role}</h4>
            <p>{member.bio}</p>
            <div className="social-icons">
              {Object.entries(member.socials).map(([platform, url]) => (
                <SocialIcon key={platform} platform={platform} url={url} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* <Footer /> */}
    </div>
  );
};

export default TeamPage;
