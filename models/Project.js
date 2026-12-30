import { DataTypes, Model } from "sequelize";
import sequelize from "../db.js";

class Project extends Model {}

Project.init(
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
          msg: "عنوان پروژه نمی‌تواند خالی باشد",
        },
        len: {
          args: [3, 150],
          msg: "عنوان پروژه باید بین ۳ تا ۱۵۰ کاراکتر باشد",
        },
      },
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Project",
    tableName: "projects",
    timestamps: true,
    // paranoid: true,
  }
);

export default Project;