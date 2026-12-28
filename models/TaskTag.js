import { DataTypes, Model } from "sequelize";
import sequelize from "../db.js";

class TaskTag extends Model {}

TaskTag.init(
  {
    task_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
    },

    tag_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "TaskTag",
    tableName: "task_tags",
    timestamps: false,
  }
);

export default TaskTag;