import { DataTypes, Model } from "sequelize";
import sequelize from "../db.js";

class User extends Model {}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    first_name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "نام نمی‌تواند خالی باشد",
        },
      },
    },

    last_name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "نام خانوادگی نمی‌تواند خالی باشد",
        },
      },
    },

    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: {
        msg: "این ایمیل قبلاً ثبت شده است",
      },
      validate: {
        notEmpty: {
          msg: "ایمیل نمی‌تواند خالی باشد",
        },
        isEmail: {
          msg: "ایمیل معتبر نیست",
        },
      },
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "رمز عبور نمی‌تواند خالی باشد",
        },
      },
    },
  },
  {
    sequelize,
    modelName: "User",
    tableName: "users",
    timestamps: true,
    // paranoid: true,
  },
);

export default User;
