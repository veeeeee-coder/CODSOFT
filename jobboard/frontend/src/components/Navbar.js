import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        💼 Job<span>Board</span>
      </Link>

      <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <span></span><span></span><span></span>
      </button>

      <ul className={`navbar-links ${isOpen ? 'open' : ''}`}>
        <li><Link to="/jobs" onClick={() => setIsOpen(false)}>Find Jobs</Link></li>
        {!user ? (
          <>
            <li><Link to="/login" onClick={() => setIsOpen(false)}>Login</Link></li>
            <li><Link to="/register" className="btn-nav" onClick={() => setIsOpen(false)}>Sign Up</Link></li>
          </>
        ) : (
          <>
            <li>
              <Link
                to={user.role === 'employer' ? '/employer/dashboard' : '/candidate/dashboard'}
                onClick={() => setIsOpen(false)}
              >
                Dashboard
              </Link>
            </li>
            <li>
              <button onClick={handleLogout} className="btn-nav">Logout</button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
