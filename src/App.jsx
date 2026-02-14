// frontend/src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Correct NavBar import (your file is NavBar.jsx with capital B)
import Navbar from "./components/NavBar";

// Auth protection
import RequireAuth from "./components/RequireAuth";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import StudentDashboard from "./pages/StudentDashboard";
import ImportantQuestions from "./pages/ImportantQuestions";
import ResourceLinks from "./pages/ResourceLinks";
import Attendance from "./pages/Attendance";
import Result from "./pages/Result";
import PreviousPapers from "./pages/PreviousPapers";
import ResumePreparation from "./pages/ResumePreparation";
import FacultyDashboard from "./pages/FacultyDashboard";

export default function App() {
  return (
    <>
      {/* Navbar appears on all pages */}
      <Navbar />

      {/* Main Routing */}
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Student Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <RequireAuth>
              <StudentDashboard />
            </RequireAuth>
          }
        />

        <Route
          path="/notes"
          element={
            <RequireAuth>
              <ImportantQuestions />
            </RequireAuth>
          }
        />

        <Route
          path="/resources"
          element={
            <RequireAuth>
              <ResourceLinks />
            </RequireAuth>
          }
        />

        <Route
          path="/attendance"
          element={
            <RequireAuth>
              <Attendance />
            </RequireAuth>
          }
        />

        <Route
          path="/results"
          element={
            <RequireAuth>
              <Result />
            </RequireAuth>
          }
        />

        <Route
          path="/papers"
          element={
            <RequireAuth>
              <PreviousPapers />
            </RequireAuth>
          }
        />

        <Route
          path="/resume"
          element={
            <RequireAuth>
              <ResumePreparation />
            </RequireAuth>
          }
        />

        {/* Faculty Protected Route */}
        <Route
          path="/faculty"
          element={
            <RequireAuth>
              <FacultyDashboard />
            </RequireAuth>
          }
        />

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </>
  );
}
