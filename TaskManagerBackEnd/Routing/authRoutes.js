import { register, login } from "../Controllers/authController.js";
import { Router } from "express";

const authRoutes = Router();

authRoutes.post('/user/register', register);
authRoutes.post('/user/login', login);

export default authRoutes;