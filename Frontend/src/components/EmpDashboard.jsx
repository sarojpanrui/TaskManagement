import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import Profile from "./Profile";

const EmpDashboard = () => {
  const [employeeName, setEmployeeName] = useState("John Doe");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch tasks for logged-in employee
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const token = Cookies.get("token");
        if (!token) {
          console.error("Token not found in cookies");
          return;
        }

        // ✅ Decode JWT (second part of the token)
        const payload = JSON.parse(atob(token.split(".")[1]));

        const empId = payload.id; // your backend sets this at login
        setEmployeeName(`${payload.name.firstname} ${payload.name.lastname}`);

        console.log(empId);



        const res = await fetch(
          `http://localhost:8000/api/v1/getTask/${empId}`,
          {
            method: "GET",
            headers: { Authorization: `Bearer ${token}` }, // send token if needed
          }
        );

        const data = await res.json();

        if (res.ok) {
          setTasks(data.tasks || []);
        } else {
          console.error(data.message);
        }
      } catch (error) {
        console.error("Error fetching tasks:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);


  // Toggle task status (Mark Done / In Progress)
  const toggleTask = async (taskId, currentStatus) => {
    try {
      const newStatus = currentStatus === "completed" ? "in-progress" : "completed";

      const res = await fetch(
        `http://localhost:8000/api/v1/task/${taskId}/status`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        // Update state locally
        setTasks((prevTasks) =>
          prevTasks.map((task) =>
            task._id === taskId ? { ...task, status: newStatus } : task
          )
        );
      } else {
        console.error(data.message);
      }
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Profile />

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-800">
            Welcome, {employeeName}
          </h1>
        </div>





        {/* Tasks Section */}
        <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6 border-b pb-3">
            Your Tasks
          </h3>

          {loading ? (
            <p className="text-gray-500">Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <p className="text-gray-500">No tasks assigned yet.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {tasks.map((task) => (
                <div
                  key={task._id}
                  className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition p-5 flex flex-col justify-between"
                >
                  {/* Task Title */}
                  <h4
                    className={`text-lg font-semibold mb-2 ${task.status === "completed"
                        ? "line-through text-gray-400"
                        : "text-gray-900"
                      }`}
                  >
                    {task.title}
                  </h4>

                  {/* Task Description */}
                  <p className="text-gray-600 text-sm mb-4">{task.description}</p>

                  {/* Assigned Info */}
                  <div className="text-sm text-gray-500 mb-2">
                    <span className="font-medium">Assigned By:</span>{" "}
                    {task.assignedBy?.username || task.assignedBy?.email || "Unknown"}
                  </div>

                  {/* Due Date */}
                  <div className="text-sm text-gray-500 mb-4">
                    <span className="font-medium">Due:</span>{" "}
                    {task.duedate
                      ? new Date(task.duedate).toLocaleDateString()
                      : "No deadline"}
                  </div>

                  {/* Status Button */}
                  <button
                    onClick={() => toggleTask(task._id, task.status)}
                    className={`w-full py-2 px-4 rounded-lg text-white font-medium transition ${task.status === "completed"
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-yellow-500 hover:bg-yellow-600"
                      }`}
                  >
                    {task.status === "completed" ? "✅ Completed" : "Mark as Done"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>



      </div>
    </div>
  );
};

export default EmpDashboard;
