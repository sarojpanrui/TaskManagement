import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import Profile from "./Profile";
import { toast } from "react-toastify";

const AdminDashboard = () => {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [roletype, setRoletype] = useState();
  const [employees, setEmployees] = useState([]);
  const [teamLeads, setTeamLeads] = useState([]);

  // Task state
  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    duedate: "",
    assignedTo: "",
    assignedBy: "",
  });

  const navigate = useNavigate();

  // Logout function
  const handleLogout = () => {
    Cookies.remove("role");
    Cookies.remove("token");
    Cookies.remove("sessionId");
    navigate("/");
  };

  // Create User
  const handleAddUser = async (e) => {
    e.preventDefault();

    if (!firstname || !lastname || !email || !password || !role) {
      alert("Please fill all fields");
      return;
    }

    const newUser = { firstname, lastname, email, password, role, roletype };

    try {
      const res = await fetch("http://localhost:8000/api/v1/createUser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("User created successfully!");
        setFirstname("");
        setLastname("");
        setEmail("");
        setPassword("");
        setRole("");
        setRoletype("");
        fetchEmployee();
        fetchTeamLeads();
      } else {
        alert("Error: " + data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  // Assign Task
  const handleAssignTask = async (e) => {
    e.preventDefault();

    const { title, description, duedate, assignedTo, assignedBy } = taskForm;
    if (!title || !description || !duedate || !assignedTo || !assignedBy) {
      toast.error("Please fill all task fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:8000/api/v1/addTask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(taskForm),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("Task assigned successfully!");
        setTaskForm({
          title: "",
          description: "",
          duedate: "",
          assignedTo: "",
          assignedBy: "68b83e679048598267018835",
        });
      } else {
        toast.error(data.message || "Error assigning task");
      }
    } catch (err) {
      console.error("Error assigning task:", err);
      toast.error("Server error while assigning task");
    }
  };

  const fetchTeamLeads = async () => {
    const res = await fetch("http://localhost:8000/api/v1/getTeamLead");
    const data = await res.json();
    setTeamLeads(data?.employees || []);
  };

  const fetchEmployee = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/v1/getEmployee");
      const data = await res.json();
      setEmployees(data?.employees || []);
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  useEffect(() => {
    fetchTeamLeads();
    fetchEmployee();
  }, []);

  async function deleteUser(userId) {
    await fetch(`http://localhost:8000/api/v1/deleteUser/${userId}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((err) => console.error(err));

    fetchEmployee();
    fetchTeamLeads();
    toast.success("User deleted successfully!");
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Profile Section */}
      <div className="w-64 bg-white shadow-lg p-6">
        <Profile />
      </div>

      {/* Main Dashboard Section */}
      <div className="flex-1 p-8 overflow-y-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8">
          <h1 className="text-4xl font-extrabold text-gray-800 text-center sm:text-left">
            Admin Dashboard
          </h1>
        </div>

        {/* Create User Section */}
        <form onSubmit={handleAddUser} className="bg-white shadow-lg rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Create User</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input type="text" placeholder="First Name" value={firstname} onChange={(e) => setFirstname(e.target.value)} className="border rounded-lg p-2" />
            <input type="text" placeholder="Last Name" value={lastname} onChange={(e) => setLastname(e.target.value)} className="border rounded-lg p-2" />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="border rounded-lg p-2" />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="border rounded-lg p-2" />
            <select value={role} onChange={(e) => {
              setRole(e.target.value);
              if (e.target.value === "employee") setRoletype(2);
              else setRoletype(1);
            }} className="border rounded-lg p-2">
              <option value="">Select Role</option>
              <option value="employee">Employee</option>
              <option value="teamlead">Team Lead</option>
            </select>
          </div>
          <button type="submit" className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow">Add User</button>
        </form>

        {/* Users Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Employees */}
          <div className="bg-white shadow-md rounded-2xl p-5">
            <h2 className="text-lg font-semibold text-gray-700 mb-3">Employees</h2>
            {employees.length === 0 ? (
              <p className="text-gray-500">No employees added yet.</p>
            ) : (
              <ul className="flex flex-wrap gap-3">
                {employees.map((emp, idx) => (
                  <li key={idx} className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg shadow">
                    {emp.name ? `${emp.name.firstname} ${emp.name.lastname}` : emp.username}
                    <button className="bg-red-500 p-2 text-white rounded-2xl ml-2" onClick={() => deleteUser(emp._id)}>Delete</button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Team Leads */}
          <div className="bg-white shadow-md rounded-2xl p-5">
            <h2 className="text-lg font-semibold text-gray-700 mb-3">Team Leads</h2>
            {teamLeads.length === 0 ? (
              <p className="text-gray-500">No team leads added yet.</p>
            ) : (
              <ul className="flex flex-wrap gap-3">
                {teamLeads.map((emp, idx) => (
                  <li key={idx} className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg shadow">
                    {emp.name ? `${emp.name.firstname} ${emp.name.lastname}` : emp.username}
                    <button className="bg-red-500 p-2 text-white rounded-2xl ml-2" onClick={() => deleteUser(emp._id)}>Delete</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Assign Task Section */}
        <div className="bg-white shadow-lg rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Assign Task</h2>
          <form onSubmit={handleAssignTask} className="space-y-4">

            {/* Select Employee */}
            
             <div>
              <label className="block font-medium">Assign To (Employee):</label>
              <select
                value={taskForm.assignedTo}
                onChange={(e) => setTaskForm({ ...taskForm, assignedTo: e.target.value })}
                className="border rounded-lg p-2 w-full"
                required
              >
                <option value="">-- Select Employee --</option>
                {employees.map((emp) => (
                  <option key={emp._id} value={emp._id}>
                    {emp.name ? `${emp.name.firstname} ${emp.name.lastname}` : emp.username}
                  </option>
                ))}
              </select>
            </div> 

            {/* Select Team Lead */}
            <div>
              <label className="block font-medium">Assigned By (Team Lead):</label>
              <select
                value={taskForm.assignedBy}
                onChange={(e) => setTaskForm({ ...taskForm, assignedBy: e.target.value })}
                className="border rounded-lg p-2 w-full"
                required
              >
                <option value="">-- Select Team Lead --</option>
                {teamLeads.map((lead) => (
                  <option key={lead._id} value={lead._id}>
                    {lead.name ? `${lead.name.firstname} ${lead.name.lastname}` : lead.username}
                  </option>
                ))}
              </select>
            </div>

            {/* Task Title */}
            <div>
              <label className="block font-medium">Title:</label>
              <input
                type="text"
                value={taskForm.title}
                onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                className="border rounded-lg p-2 w-full"
                required
              />
            </div>

            {/* Task Description */}
            <div>
              <label className="block font-medium">Description:</label>
              <textarea
                value={taskForm.description}
                onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                className="border rounded-lg p-2 w-full"
                required
              />
            </div>

            {/* Task Due Date */}
            <div>
              <label className="block font-medium">Due Date:</label>
              <input
                type="date"
                value={taskForm.duedate}
                onChange={(e) => setTaskForm({ ...taskForm, duedate: e.target.value })}
                className="border rounded-lg p-2 w-full"
                required
              />
            </div>

            <button
              type="submit"
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
            >
              Assign Task
            </button>
          </form>
        </div>




      </div>
    </div>
  );
};

export default AdminDashboard;
