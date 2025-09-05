const mongoose = require("mongoose");
const Task = require("../model/taskModel");

// Get all tasks assigned to a specific employee
exports.getTask = async (req, res) => {
    try {
        const { empId } = req.params;

        // Validate empId
        // if (!mongoose.Types.ObjectId.isValid(empId)) {
        //   return res.status(400).json({ message: "Invalid employee ID" });
        // }

        // Fetch tasks assigned to employee
        const tasks = await Task.find({ assignedTo: new mongoose.Types.ObjectId(empId) })
            .populate("assignedBy", "username email")
            .populate("assignedTo", "username email");


        if (!tasks.length) {
            return res.status(404).json({ message: "No tasks found for this employee" });
        }

        res.status(200).json({ tasks });
    } catch (error) {
        console.error("Error fetching tasks:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};
