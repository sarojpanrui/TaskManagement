import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Profile = () => {
  const [user, setUser] = useState({ name: { firstname: "", lastname: "" }, email: "", role: "" });
  const navigate = useNavigate();

  useEffect(() => {
    const token = Cookies.get("token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1])); // decode JWT payload
        setUser({
          name: payload.name || { firstname: "User", lastname: "" },
          email: payload.email || "user@example.com",
          role: payload.role || "Employee",
        });
      } catch (err) {
        console.error("Invalid token", err);
      }
    }
  }, []);

  const handleLogout = () => {
    Cookies.remove("token");
    Cookies.remove("role");
    Cookies.remove("sessionId");
    navigate("/");
    toast.info("Logged out successfully");
  };

  // Get initials safely
  const initials = `${user.name.firstname?.charAt(0) || "U"}${user.name.lastname?.charAt(0) || ""}`.toUpperCase();

  return (
    <div className="w-64 h-screen bg-white shadow-lg p-6 flex flex-col items-center">
      {/* Profile Picture */}
      <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center text-2xl font-bold text-gray-700 mb-4">
        {initials}
      </div>

      {/* Profile Info */}
      <h2 className="text-lg font-semibold text-gray-800">
        {user.name.firstname} {user.name.lastname}
      </h2>
      <p className="text-sm text-gray-500">{user.email}</p>
      <span className="mt-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
        {user.role}
      </span>

      <hr className="my-6 w-full border-gray-200" />

      {/* Navigation Links */}
      <ul className="space-y-3 w-full text-gray-700">
        <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">Dashboard</li>
        <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">Employees</li>
        <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">Tasks</li>
        <li className="hover:bg-gray-100 p-2 rounded cursor-pointer">Settings</li>
      </ul>

      <button
        className="mt-auto w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
};

export default Profile;
