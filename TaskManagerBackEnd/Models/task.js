import sequelize from "../database.js";
import { DataTypes } from "sequelize";

const Task = sequelize.define('Task', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    task_title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    task_details: {
        type: DataTypes.STRING,
    },
    task_starts_on: {
        type: DataTypes.DATE,
        allowNull: false
    },
    task_ends_on: {
        type: DataTypes.DATE,
        allowNull: false
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: 'tasks'
});

export default Task;