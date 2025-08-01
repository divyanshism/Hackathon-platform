//@ts-nocheck
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../auth/styles/studentHackathon.css';

import StudentLayout from './StudentLayout';

const StudentHackathons = () => {
  const [quizHackathons, setQuizHackathons] = useState([]);
  const [projectHackathons, setProjectHackathons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/student/hackathons', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
    .then(res => {
      const all = res.data || [];
      setQuizHackathons(all.filter(h => h.mode === 'quiz'));
      setProjectHackathons(all.filter(h => h.mode === 'project'));
    })
    .catch(err => {
      console.error("❌ Failed to load hackathons:", err);
      alert("Failed to load hackathons.");
    })
    .finally(() => setLoading(false));
  }, []);

  const renderHackathonCards = (hackathons, type) => {
    if (loading) {
      return Array(3).fill(0).map((_, i) => (
        <div key={`skeleton-${i}`} className="hack-card skeleton-card" />
      ));
    }

    if (hackathons.length === 0) {
      return (
        
        <div className="empty-state">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p>No {type} hackathons available</p>
        </div>
      );
    }

    return hackathons.map((hack) => (
      
      <div key={hack._id} className="hack-card">
        <div className="hack-card-content">
          <h3>{hack.name}</h3>
          <p>{hack.description}</p>
          <div className="hack-card-actions">
            <div className="button-container">
              <Link to={
                type === 'quiz' 
                  ? `/student/attempt/${hack._id}`
                  : `/student/submit-project/${hack._id}`
              }>
                <button className={`btn-${type === 'quiz' ? 'quiz' : 'project'}`}>
                  {type === 'quiz' ? 'Attempt Quiz' : 'Submit Project'}
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    ));
  };

  return (
    <StudentLayout>
    <div className="student-hackathons">
      {/* ================= Quiz Hackathons ================= */}
      <h2>🧠 Quiz Hackathons</h2>
      <div className="hackathon-grid">
        {renderHackathonCards(quizHackathons, 'quiz')}
      </div>

      {/* ================= Project Hackathons ================= */}
      <h2 className="mt-10">🚀 Project Hackathons</h2>
      <div className="hackathon-grid">
        {renderHackathonCards(projectHackathons, 'project')}
      </div>
    </div>
    </StudentLayout>
  );
};

export default StudentHackathons;