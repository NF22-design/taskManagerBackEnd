import 'dotenv/config';
import express from 'express';
import sequelize from './database.js';
import cors from 'cors';
import errorhandler from './Middleware/errorMiddleware.js';
import taskRoutes from './Routing/taskRoutes.js';
import authRoutes from './Routing/authRoutes.js';

const app = express();
const port = process.env.APP_PORT;
app.use(express.json());
app.use(cors());
app.use('/api', taskRoutes);
app.use('/api', authRoutes);
// app.use(errorhandler());
(async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected succesfully.');
        await sequelize.sync();
        console.log('The models are synchronized.');
        app.listen(port ,() => {
            console.log(`The app is listening on port: ${port}`);
        });
    } catch (error) {
        console.error('Unable to connect to the database: ', error);
    }
})();