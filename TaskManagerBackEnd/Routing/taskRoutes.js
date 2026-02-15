import { Router } from "express";
import {
    getTask,
    getTasks,
    createTask,
    updateTask,
    deleteTask
} from "../Controllers/taskController.js";
import authMiddleware from "../Middleware/authMiddleware.js";

const taskRoutes = Router();

taskRoutes.get('/tasks', authMiddleware, getTasks);
taskRoutes.get('/tasks/:id', authMiddleware, getTask);
taskRoutes.post('/tasks', authMiddleware, createTask);
taskRoutes.put('/tasks/:id', authMiddleware, updateTask);
taskRoutes.delete('/tasks/:id', authMiddleware, deleteTask);

export default taskRoutes;