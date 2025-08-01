// @ts-nocheck
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCode, FaLightbulb, FaUsers, FaSignOutAlt, FaUser } from 'react-icons/fa';
import '../auth/styles/StudentLayout.css'; // Create this file

const StudentLayout = ({ children }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="student-dashboard-container">
      <div className="sidebar">
        <h2>AquaHack</h2>
      <button onClick={() => navigate('/student/participation')}><FaUsers /> Participation</button>
          
            <button onClick={() => navigate('/student/team-creation')}>
       <FaUsers /> Team Creation
     </button>
     <button onClick={() => navigate('/student/hackathons')}>
       <FaCode /> Hackathons
     </button>
     
     
           <button onClick={() => navigate('/student/feedback')}>
       <FaLightbulb /> Feedback
     </button>
     
             <button onClick={() => navigate('/student/profile')}><FaUser /> Profile</button>
             <button onClick={handleLogout}><FaSignOutAlt /> Logout</button>
      </div>

      <div className="student-content">
        {children}
      </div>
    </div>
  );
};

export default StudentLayout;
