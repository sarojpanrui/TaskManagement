const Task = require('../model/taskModel'); // adjust path if needed

// Add Task Controller
const addTask = async (req, res) => {
    try {
        const { title, description, duedate, assignedTo, assignedBy } = req.body;

        // Validate input (basic check)
        if (!title || !description || !duedate || !assignedTo) {
            return res.status(400).json({ message: "All required fields must be provided" });
        }

        // Create new task
        const newTask = new Task({
            title,
            description,
            duedate,
            assignedTo,
            assignedBy: assignedBy || req.user?._id // optional: assign current user if logged in
        });

        // Save task to DB
        const savedTask = await newTask.save();

        res.status(201).json({
            message: "Task created successfully",
            task: savedTask
        });
    } catch (error) {
        console.error("Error creating task:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

module.exports = { addTask };
