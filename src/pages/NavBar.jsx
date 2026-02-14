// frontend/src/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="sb-nav">
      <div className="sb-nav-inner">

        {/* Clean logo (no emoji, no icon) */}
        <Link to="/" className="sb-logo">
          <span className="logo-text">StudyBuddy</span>
        </Link>

        <nav className="sb-links">
          <Link to="/dashboard">Home</Link>
          <Link to="/notes">Notes</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/results">Results</Link>
        </nav>

        <div className="sb-actions">
          <Link to="/login" className="sb-login">Login</Link>
          <Link to="/signup" className="sb-cta">Sign Up</Link>
        </div>

      </div>
    </header>
  );
}
