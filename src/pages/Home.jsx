import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";


export default function Home() {
  return (
    <div className="home-page">
      <header className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Study<strong>Buddy</strong>
          </h1>
          <p className="hero-sub">
            Centralize notes, courses, results and attendance — collaborate with faculty,
            discover resources, and stay on track with your semester.
          </p>

          <div className="hero-ctas" role="group" aria-label="Primary actions">
            <Link to="/signup" className="btn btn-primary">Get Started — It's Free</Link>
            <Link to="/login" className="btn btn-outline">Sign In</Link>
          </div>

          <ul className="hero-highlights" aria-hidden="false">
            <li><strong>Fast access</strong> to results & attendance</li>
            <li><strong>Upload & share</strong> resources for faculty</li>
            <li><strong>Organize</strong> notes by course & topic</li>
          </ul>
        </div>

        <div className="hero-visual" aria-hidden="true">
          {/* Simple, responsive SVG illustration (copy-paste safe) */}
          <svg viewBox="0 0 800 600" className="illustration" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="g" x1="0" x2="1">
                <stop offset="0" stopColor="#6a8cff" />
                <stop offset="1" stopColor="#5ce0c6" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="800" height="600" rx="20" fill="url(#g)" opacity="0.08" />
            <g transform="translate(120,80)" fill="none" stroke="#2f3b8f" strokeWidth="2">
              <rect x="0" y="0" width="560" height="360" rx="16" fill="#fff" opacity="0.96" />
              <rect x="24" y="24" width="512" height="48" rx="8" fill="#f5f7ff" />
              <rect x="24" y="96" width="200" height="220" rx="8" fill="#fbfdff" />
              <rect x="244" y="96" width="292" height="220" rx="8" fill="#fbfdff" />
            </g>

            {/* floating cards */}
            <g transform="translate(480,20)">
              <rect x="0" y="0" width="200" height="120" rx="12" fill="#fff" opacity="0.9" />
              <circle cx="28" cy="36" r="16" fill="#6a8cff" />
              <rect x="58" y="24" width="120" height="18" rx="8" fill="#eef4ff" />
              <rect x="58" y="56" width="150" height="12" rx="6" fill="#f6fbff" />
            </g>
          </svg>
        </div>
      </header>

      <section className="features" aria-labelledby="features-heading">
        <h2 id="features-heading">What you can do</h2>
        <div className="feature-grid">

          <article className="feature">
            <div className="icon" aria-hidden="true">📚</div>
            <h3>Organize Notes</h3>
            <p>Group notes by course, tag them, and find everything with lightning-fast search.</p>
          </article>

          <article className="feature">
            <div className="icon" aria-hidden="true">🧑‍🏫</div>
            <h3>Faculty Uploads</h3>
            <p>Faculty can upload slides and assignments — students get a single source of truth.</p>
          </article>

          <article className="feature">
            <div className="icon" aria-hidden="true">📈</div>
            <h3>Track Progress</h3>
            <p>View your attendance and results in one place and track improvements over time.</p>
          </article>

          <article className="feature">
            <div className="icon" aria-hidden="true">🔗</div>
            <h3>Seamless Sharing</h3>
            <p>Share course resources and collaborate with classmates through links and comments.</p>
          </article>

        </div>
      </section>

      <section className="cta-strip" aria-hidden="false">
        <div>
          <h3>Ready to simplify your studies?</h3>
          <p>Create an account and explore StudyBuddy for free.</p>
        </div>
        <div>
          <Link to="/signup" className="btn btn-cta">Create account</Link>
        </div>
      </section>

      <footer className="home-footer">
        <small>© {new Date().getFullYear()} StudyBuddy — Built for students & faculty</small>
      </footer>
    </div>
  );
}
