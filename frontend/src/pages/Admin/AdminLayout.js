// @ts-nocheck
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUsers } from 'react-icons/fi';
import { FaRocket, FaTrophy, FaUser, FaSignOutAlt } from 'react-icons/fa';
import '../auth/styles/AdminLayout.css'; // you’ll create this CSS file

const AdminLayout = ({ children }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="admin-dashboard-container">
      <div className="sidebar">
        <h2>AquaHack</h2>
<button onClick={() => navigate('/admin/user-management')}>
  <FiUsers /> User Management
</button>

<button onClick={() => navigate('/admin/hackathons')}>
  <FaRocket /> Hackathons
</button>

<button onClick={() => navigate('/admin/create-hackathon')}>
  <FaRocket /> Create Hackathon
</button>

<button onClick={() => navigate('/admin/teams')}>
  <FaUser /> Teams
</button> {/* ✅ NEW BUTTON */}

<button onClick={() => navigate('/admin/leaderboard')}>
  <FaTrophy /> Leaderboard
</button>

<button onClick={() => navigate('/admin/profile')}>
  <FaUser /> Profile
</button>

<button onClick={handleLogout}>
  <FaSignOutAlt /> Logout
</button>

      </div>

      <div className="admin-content">
        {children}
      </div>
    </div>
  );
};

export default AdminLayout;
