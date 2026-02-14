import React from "react";
import { Navigate } from "react-router-dom";

export default function RequireAuth({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    // If user is not logged in, redirect to login
    return <Navigate to="/login" replace />;
  }

  // If logged in, show the page
  return children;
}
