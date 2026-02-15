import { Task } from "../Models/index.js";

async function getTasks(req, res) {
    try {
        const userId = req.user.id;
        const tasks = await Task.findAll({ where: {user_id: userId} });
        res.json(tasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching tasks.' });
    }
}

async function getTask(req, res) {
    try {
        const userId = req.user.id;
        const { id } = req.params;
        const task = await Task.findOne({ where: { id, user_id: userId } });
        if (!task) return res.status(404).json({ message: 'Task not found.' });
        res.json(task);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching the task.' });
    }
}

async function createTask(req, res) {
    try {
        const userId = req.user.id;
        const { task_title, task_details, task_starts_on, task_ends_on } = req.body;
        if (!task_title) {
            return res.status(400).json({ message: 'Task title is required' });
        }
        const createdTask = await Task.create({
            task_title,
            task_details,
            task_starts_on,
            task_ends_on,
            user_id: userId
        });
        res.status(201).json({ message: 'Task created successfully.', createdTask });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to create the task.' });
    }
}

async function updateTask(req, res) {
    try {
        const { id } = req.params;
        const userId = req.user.id;
        const { task_title, task_details, task_starts_on, task_ends_on } = req.body;
        const task = await Task.findOne({ where: { id, user_id: userId} });
        if (!task) return res.status(500).json({ message: 'Task not found.' });
        await task.update({ task_title, task_details, task_starts_on, task_ends_on });
        return res.json({
            message: 'Task updated successfully.',
            task
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to update task.' });
    }
}

async function deleteTask(req, res) {
    try {
        const userId = req.user.id;
        const { id } = req.params;
        const task = await Task.findOne({ where: { id, user_id: userId } });
        if (!task) return res.status(404).json({ message: 'Task not found.' });
        await task.destroy();
        res.json({ message: 'Task deleted successfully.' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to delete task.' });
    }
}

export { getTasks, getTask, createTask, updateTask, deleteTask };