import { Link } from 'react-router-dom';
import './Navbar.css';

export const Navbar = () => (
  <nav className="navbar">
    <h1>🌙 Midnight Thought Logger</h1>
    <div className="nav-links">
      <Link to="/">Log</Link>
      <Link to="/history">History</Link>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/reflection">Reflection</Link>
      <Link to="/settings">Settings</Link>
      <Link to="/about">About</Link>
    </div>
  </nav>
);
