// Signup.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    registerNumber: "",
    phone: "",
    email: "",
    password: "",
    role: "student",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // basic client-side validation (optional)
    if (!form.name || !form.email || !form.password) {
      alert("Please fill in required fields (name, email, password).");
      return;
    }

    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/auth/signup", form);
      alert("Signup successful! Redirecting to login...");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Signup failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page" role="main">
      <div className="signup-card" aria-labelledby="signupTitle">
        <h2 id="signupTitle" className="signup-title">Create an Account</h2>

        <form className="signup-form" onSubmit={handleSubmit} noValidate>
          <label className="field" aria-hidden={false}>
            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
              autoComplete="name"
            />
            <span className="label">Full Name</span>
          </label>

          <label className="field">
            <input
              name="registerNumber"
              placeholder="Register Number"
              value={form.registerNumber}
              onChange={handleChange}
              autoComplete="off"
            />
            <span className="label">Register Number</span>
          </label>

          <label className="field">
            <input
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              inputMode="tel"
              autoComplete="tel"
            />
            <span className="label">Phone Number</span>
          </label>

          <label className="field">
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
            <span className="label">Email</span>
          </label>

          <label className="field field-password">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="new-password"
            />
            <span className="label">Password</span>
            <button
              type="button"
              className="toggle"
              onClick={() => setShowPassword((s) => !s)}
              aria-pressed={showPassword}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </label>

          <label className="field">
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              aria-label="Role"
            >
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
            </select>
            <span className="label select-label">Role</span>
          </label>

          <button className="signup-btn" type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Sign Up"}
          </button>

          <p className="signup-footer">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/login")}
              style={{
                background: "transparent",
                border: "none",
                padding: 0,
                margin: 0,
                color: "inherit",
                fontWeight: 700,
                textDecoration: "underline",
                cursor: "pointer",
              }}
            >
              Login
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
