import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-top">
        <h1>🌙 Midnight Thought Logger</h1>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Log</Link>
        <Link to="/companion" onClick={() => setMenuOpen(false)}>Companion</Link>
        <Link to="/history" onClick={() => setMenuOpen(false)}>History</Link>
        <Link to="/search" onClick={() => setMenuOpen(false)}>Search</Link>
        <Link to="/calendar" onClick={() => setMenuOpen(false)}>Calendar</Link>
        <Link to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link>
        <Link to="/insights" onClick={() => setMenuOpen(false)}>Insights</Link>
        <Link to="/toolkit" onClick={() => setMenuOpen(false)}>Toolkit</Link>
        <Link to="/goals" onClick={() => setMenuOpen(false)}>Goals</Link>
        <Link to="/quotes" onClick={() => setMenuOpen(false)}>Quotes</Link>
        <Link to="/settings" onClick={() => setMenuOpen(false)}>Settings</Link>
      </div>
    </nav>
  );
};
