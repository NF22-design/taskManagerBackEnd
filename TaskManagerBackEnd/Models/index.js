import Task from "./task.js";
import User from "./user.js";

User.hasMany(Task, {
    foreignKey: 'user_id',
    onDelete: 'CASCADE'
});

Task.belongsTo(User, {
    foreignKey: 'user_id'
});

export { User, Task };