// components/LoginProtect.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";

const LoginProtect = ({ children }) => {
  const token = Cookies.get("token"); // check if token cookie exists
  const role = Cookies.get("role");   // optional: check role for redirect

  if (token) {
    // redirect based on role if logged in
    if (role === "admin") return <Navigate to="/admin" replace />;
    if (role === "teamlead") return <Navigate to="/teamlead" replace />;
    if (role === "employee") return <Navigate to="/employee" replace />;
    
    // fallback in case role is missing
    return <Navigate to="/" replace />;
  }

  // allow access to login if no token
  return children;
};

export default LoginProtect;
