// src/pages/Login.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation, Link } from "react-router-dom";
import "./Login.css"; // make sure this path is correct

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [remember, setRemember] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  // if redirected here by RequireAuth, return to the page after login
  const from = (location.state && location.state.from && location.state.from.pathname) || "/dashboard";

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });

      // store token & user (respect backend names)
      const tokenKey = "token";
      const userKey = "user";

      if (remember) {
        localStorage.setItem(tokenKey, res.data.token);
        localStorage.setItem(userKey, JSON.stringify(res.data.user));
      } else {
        sessionStorage.setItem(tokenKey, res.data.token);
        sessionStorage.setItem(userKey, JSON.stringify(res.data.user));
      }

      // route by role (make sure routes match your App)
      if (res.data.user?.role === "student") navigate(from, { replace: true });
      else navigate("/faculty", { replace: true });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Login failed. Check your credentials or server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card" role="main" aria-labelledby="login-heading">
        <div className="brand">
          <img alt="StudyBuddy logo" src="/logo192.png" className="brand-logo" onError={(e)=>{e.target.style.display='none'}}/>
          <h1 id="login-heading">Welcome back</h1>
          <p className="muted">Sign in to access notes, resources and your dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form" noValidate>
          {error && <div className="error">{error}</div>}

          <label htmlFor="email" className="label">Email</label>
          <input
            id="email"
            className="input"
            type="email"
            placeholder="you@college.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            required
          />

          <div className="pwd-row">
            <div style={{ flex: 1 }}>
              <label htmlFor="password" className="label">Password</label>
              <input
                id="password"
                className="input"
                type={showPwd ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            <button
              type="button"
              aria-label={showPwd ? "Hide password" : "Show password"}
              className="show-btn"
              onClick={() => setShowPwd((s) => !s)}
              tabIndex={0}
            >
              {showPwd ? "Hide" : "Show"}
            </button>
          </div>

          <div className="row-between">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Remember me
            </label>

            <Link to="/forgot" className="muted small">Forgot?</Link>
          </div>

          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? <span className="spinner" aria-hidden /> : "Sign In"}
          </button>

          <div className="signup-row">
            <span className="muted">New here?</span>{" "}
            <Link to="/signup" className="link">Create an account</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
