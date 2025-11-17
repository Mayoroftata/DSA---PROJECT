const TaskQueue = require("../datastructures/queue");
const Task = require("../models/Task");

// Add task
exports.addTask = async (req, res) => {
    const { task } = req.body;
    TaskQueue.enqueue(task);

    const savedTask = await Task.create({ description: task });

    res.json({ message: "Task added", savedTask });
};

// View queue
exports.viewQueue = async (req, res) => {
    const tasks = await Task.find({ status: "pending" });
    res.json({ queue: TaskQueue.getQueue(), dbQueue: tasks });
};

// Process task
exports.processTask = async (req, res) => {
    const nextTask = TaskQueue.dequeue();
    if (!nextTask) return res.json({ message: "No tasks to process" });

    const dbTask = await Task.findOneAndUpdate(
        { description: nextTask, status: "pending" },
        { status: "done" },
        { new: true }
    );

    res.json({ processed: nextTask, dbTask });
};

