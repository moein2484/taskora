import { Sequelize } from "sequelize";

const sequelize = new Sequelize("taskora", "root", "", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
});

export const connectToDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully!");
  } catch (err) {
    console.log("Database connection failed:", err.message);
    throw err;
  }
};

export default sequelize;