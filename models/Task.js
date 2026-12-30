import { DataTypes, Model } from "sequelize";
import sequelize from "../db.js";

class Task extends Model {}

Task.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    title: {
      type: DataTypes.STRING(150),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "عنوان وظیفه نمی‌تواند خالی باشد",
        },
        len: {
          args: [3, 150],
          msg: "عنوان وظیفه باید بین ۳ تا ۱۵۰ کاراکتر باشد",
        },
      },
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    status: {
      type: DataTypes.ENUM("todo", "in_progress", "done"),
      allowNull: false,
      defaultValue: "todo",
    },

    priority: {
      type: DataTypes.ENUM("low", "medium", "high"),
      allowNull: false,
      defaultValue: "medium",
    },

    due_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },

    project_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    assignee_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Task",
    tableName: "tasks",
    timestamps: true,
    // paranoid: true,
  }
);

export default Task;