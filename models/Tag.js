import { DataTypes, Model } from "sequelize";
import sequelize from "../db.js";

class Tag extends Model {}

Tag.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: {
        msg: "این برچسب قبلاً ثبت شده است",
      },
      validate: {
        notEmpty: {
          msg: "نام برچسب نمی‌تواند خالی باشد",
        },
        len: {
          args: [2, 50],
          msg: "نام برچسب باید بین ۲ تا ۵۰ کاراکتر باشد",
        },
      },
    },

    color: {
      type: DataTypes.STRING(7),
      allowNull: false,
      defaultValue: "#6366F1",
      validate: {
        is: {
          args: /^#[0-9A-Fa-f]{6}$/,
          msg: "فرمت رنگ باید به صورت Hex باشد",
        },
      },
    },
  },
  {
    sequelize,
    modelName: "Tag",
    tableName: "tags",
    timestamps: true,
    // paranoid: true,
  }
);

export default Tag;