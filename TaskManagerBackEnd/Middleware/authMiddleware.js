import 'dotenv/config';
import jwt from 'jsonwebtoken';
import { User } from '../Models/index.js';

async function authMiddleware(req, res, next) {
    try {
        const authHeader = req.headers['authorization'];
        if (!authHeader) {
            return res.status(401).json({ message: 'No token provided.' });
        }
        const token = authHeader.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'Invalid token.' });
        }
        const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
        const user = await User.findByPk(decode.id);
        if (!user) {
            return res.status(401).json({ message: 'User not found.' });
        }
        req.user = user;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Unauthorized.' });
    }
}

export default authMiddleware;