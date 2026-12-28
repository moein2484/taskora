import User from "./User.js";
import Project from "./Project.js";
import Task from "./Task.js";
import Comment from "./Comment.js";
import Tag from "./Tag.js";
import TaskTag from "./TaskTag.js";

User.hasMany(Project, {
  foreignKey: "user_id",
  as: "projects",
});
Project.belongsTo(User, {
  foreignKey: "user_id",
  as: "owner",
});
Project.hasMany(Task, {
  foreignKey: "project_id",
  as: "tasks",
});
Task.belongsTo(Project, {
  foreignKey: "project_id",
  as: "project",
});
User.hasMany(Task, {
  foreignKey: "assignee_id",
  as: "assignedTasks",
});

Task.belongsTo(User, {
  foreignKey: "assignee_id",
  as: "assignee",
});
Task.hasMany(Comment, {
  foreignKey: "task_id",
  as: "comments",
});

Comment.belongsTo(Task, {
  foreignKey: "task_id",
  as: "task",
});
User.hasMany(Comment, {
  foreignKey: "user_id",
  as: "comments",
});

Comment.belongsTo(User, {
  foreignKey: "user_id",
  as: "author",
});
Task.belongsToMany(Tag, {
  through: TaskTag,
  foreignKey: "task_id",
  otherKey: "tag_id",
  as: "tags",
});

Tag.belongsToMany(Task, {
  through: TaskTag,
  foreignKey: "tag_id",
  otherKey: "task_id",
  as: "tasks",
});
export { User, Project, Task, Comment, Tag, TaskTag };
