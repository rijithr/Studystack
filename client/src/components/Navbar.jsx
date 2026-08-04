import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav>
      <Link to="/" className="nav-brand">Course Platform</Link>
      <Link to="/">Courses</Link>
      {user?.role === 'instructor' && <Link to="/dashboard">Instructor Dashboard</Link>}
      {!user && <Link to="/login">Login</Link>}
      {!user && <Link to="/register">Register</Link>}
      {user && (
        <div className="nav-spacer" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className="nav-user">Hi, {user.name}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </nav>
  );
}
