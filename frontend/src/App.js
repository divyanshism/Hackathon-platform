import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AdminDashboard from './pages/Admin/Dashboard';
import StudentDashboard from './pages/Student/studentDash';
import AdminProfile from './pages/Admin/AdminProfile';
import StudentProfile from './pages/Student/studentProfile';
import UserManagement from './pages/Admin/UserManagement';
import CreateHackathon from './pages/Admin/CreateHackathon';
import AdminHackathons from './pages/Admin/Hackathons';
import Leaderboard from './pages/Admin/Leaderboard';
import TeamCreation from './pages/Student/teamCreation';
import Participation from './pages/Student/Participation';
import Feedback from './pages/Student/Feedback';
import ForgotPassword from './pages/auth/forgotPassword';
import AttemptQuiz from './pages/Student/attemptQuiz';
import ResetPassword from './pages/auth/resetPassword';
import StudentHackathons from './pages/Student/studentHackathon';
import HackathonDetailPage from './pages/HackathonDetailPage';
import SubmitProject from './pages/Student/projectSubmit'; 
import ProjectSubmissions from './pages/Admin/ProjectSubmission';
import AdminTeams from './pages/Admin/AdminTeam';
import TeamPage from './pages/Aboutus/TeamPage';
import Navbar from './pages/Foot-nav/Navbar';
import Footer from './pages/Foot-nav/Footer';
import Chatbot from './pages/Chatbot/Chatbot';

function App() {
  return (
    <Router>
      {/* Navbar and Footer will be visible on all pages */}
      <Navbar />
       {/* <Chatbot /> */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/student/studentdash" element={<StudentDashboard />} />
        <Route path="/admin/profile" element={<AdminProfile />} />
        <Route path="/student/profile" element={<StudentProfile />} />
        <Route path="/admin/user-management" element={<UserManagement />} />
        <Route path="/admin/create-hackathon" element={<CreateHackathon />} />
        <Route path="/admin/hackathons" element={<AdminHackathons />} />
        <Route path="/admin/hackathons/:id/leaderboard" element={<Leaderboard />} />
        <Route path="/student/team-creation" element={<TeamCreation />} />
        <Route path="/student/participation" element={<Participation />} />
        <Route path="/student/feedback" element={<Feedback />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/student/attempt/:id" element={<AttemptQuiz />} />
        <Route path="/student/hackathons" element={<StudentHackathons />} />
        <Route path="/hackathons/:hackId" element={<HackathonDetailPage />} />
        <Route path="/student/submit-project/:id" element={<SubmitProject />} />
        <Route path="/admin/project-submissions/:id" element={<ProjectSubmissions />} />
        <Route path="/register/:hackId" element={<Register />} />
        <Route path="/admin/teams" element={<AdminTeams />} />
        <Route path="/about-us" element={<TeamPage />} />

        <Route path="/FAQ" element={<Chatbot />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
