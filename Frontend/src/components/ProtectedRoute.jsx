// components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";

const ProtectedRoute = ({ children, role }) => {
  const userRole = Cookies.get("role"); // stored as "admin" | "teamlead" | "employee"

  if (!userRole) {
    return <Navigate to="/" replace />; // redirect to login if no cookie
  }

  if (userRole !== role) {
    return <Navigate to="/" replace />; // redirect if role mismatch
  }

  return children;
};

export default ProtectedRoute;
