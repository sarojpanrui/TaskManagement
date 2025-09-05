import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import Profile from "./Profile";
import { toast } from "react-toastify";

const TeamLeadDashboard = () => {
  // User state (default values)
  const [user, setUser] = useState({
    name: { firstname: "", lastname: "" },
    email: "",
    role: "",
  });

  const [employees, setEmployees] = useState([]);
  const [tasks, setTasks] = useState({});
  const [selectedEmp, setSelectedEmp] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    duedate: "",
  });

  const navigate = useNavigate();

  // Fetch employees from backend
  const fetchEmployees = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/v1/getEmployee", {
        method: "GET",
        credentials: "include", // ensures cookies are sent
      });
      const data = await res.json();
      if (res.ok) {
        setEmployees(data.employees || []);
      } else {
        toast.error(data.message || "Failed to fetch employees");
      }
    } catch (err) {
      console.error("Error fetching employees:", err);
      toast.error("Server error while fetching employees");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Assign Task (send to backend)
  const handleAssignTask = async (e) => {
    e.preventDefault();

    if (!selectedEmp || !formData.title || !formData.description || !formData.duedate) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:8000/api/v1/addTask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          assignedTo: selectedEmp,
          assignedBy: user._id, // use userId instead of name
        }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("Task assigned successfully!");
        setFormData({ title: "", description: "", duedate: "" });
        setSelectedEmp("");
      } else {
        toast.error(data.message || "Error assigning task");
      }
    } catch (err) {
      console.error("Error assigning task:", err);
      toast.error("Server error while assigning task");
    }
  };

  // Toggle task completion (local state only)
  const toggleTask = (emp, index) => {
    const updatedTasks = [...(tasks[emp] || [])];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks({ ...tasks, [emp]: updatedTasks });
  };

  // Delete employee
  const deleteUser = async (userId) => {
    try {
      const res = await fetch(`http://localhost:8000/api/v1/deleteUser/${userId}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("User deleted successfully!");
        fetchEmployees();
      } else {
        toast.error(data.message || "Failed to delete user");
      }
    } catch (err) {
      console.error("Error deleting user:", err);
      toast.error("Server error while deleting user");
    }
  };

  // Logout function
  const handleLogout = () => {
    Cookies.remove("role");
    Cookies.remove("token");
    Cookies.remove("sessionId");
    navigate("/");
  };

  // Decode JWT token to get user info
  useEffect(() => {
    const token = Cookies.get("token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        setUser({
          _id: payload.id || "",
          name: payload.name || { firstname: "User", lastname: "" },
          email: payload.email || "user@example.com",
          role: payload.role || "Employee",
        });
      } catch (err) {
        console.error("Invalid token", err);
      }
    }
  }, []);

  // Get initials safely
  const initials = `${user.name.firstname?.charAt(0) || "U"}${user.name.lastname?.charAt(0) || ""}`.toUpperCase();

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Left Sidebar */}
      <Profile initials={initials} user={user} onLogout={handleLogout} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-auto p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-extrabold text-gray-800">Team Lead Dashboard</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

        {/* Employee List */}
        <div className="bg-white shadow-lg rounded-2xl p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-700 mb-3">Employee List</h2>
          <ul className="flex flex-wrap gap-3">
            {employees.length > 0 ? (
              employees.map((emp) => (
                <li
                  key={emp._id}
                  className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg shadow flex items-center"
                >
                  {emp.name ? `${emp.name.firstname} ${emp.name.lastname}` : emp.username}
                  <button
                    className="bg-red-500 px-2 py-1 text-white rounded-lg ml-2"
                    onClick={() => deleteUser(emp._id)}
                  >
                    Delete
                  </button>
                </li>
              ))
            ) : (
              <p className="text-gray-500">No employees found</p>
            )}
          </ul>
        </div>

        {/* Assign Task Form */}
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-3">Assign Task</h2>
          <form onSubmit={handleAssignTask} className="space-y-4">
            <div>
              <label className="block font-medium">Select Employee:</label>
              <select
                value={selectedEmp}
                onChange={(e) => setSelectedEmp(e.target.value)}
                className="border rounded-lg p-2 w-full"
                required
              >
                <option value="">-- Select --</option>
                {employees.map((emp) => (
                  <option key={emp._id} value={emp._id}>
                    {emp.name ? `${emp.name.firstname} ${emp.name.lastname}` : emp.username}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-medium">Title:</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
                required
              />
            </div>

            <div>
              <label className="block font-medium">Description:</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
                required
              />
            </div>

            <div>
              <label className="block font-medium">Due Date:</label>
              <input
                type="date"
                name="duedate"
                value={formData.duedate}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
                required
              />
            </div>

            <button
              type="submit"
              className="px-4 py-2 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition"
            >
              Assign Task
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TeamLeadDashboard;
