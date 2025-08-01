// src/pages/student/StudentDash.js
import React from 'react';
import StudentLayout from './StudentLayout';
import { FaUsers, FaCode, FaTrophy, FaLightbulb } from 'react-icons/fa';
import '../auth/styles/student.css';

function StudentDash() {
  return (
    <StudentLayout>
      <h1>Welcome to the Student Dashboard</h1>
      <div className="cards">
        <div className="card">
          <div className="card-icon"><FaUsers /></div>
          <h2>Teams</h2>
          <p>4</p>
        </div>

        <div className="card">
          <div className="card-icon"><FaCode /></div>
          <h2>Hackathons</h2>
          <p>3</p>
        </div>

        <div className="card">
          <div className="card-icon"><FaTrophy /></div>
          <h2>Achievements</h2>
          <p>2 Wins</p>
        </div>

        <div className="card">
          <div className="card-icon"><FaLightbulb /></div>
          <h2>Participated</h2>
          <p>6 Hackathons</p>
        </div>
      </div>

      <div className="dashboard-footer-my-image">
        <img src="/hackstuden.avif" alt="AquaHack Banner" />
      </div>
    </StudentLayout>
  );
}

export default StudentDash;
