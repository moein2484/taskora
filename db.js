import { Sequelize } from "sequelize";
import config from "./config.js";

const { host, port, user, password, database } = config.database;

const sequelize = new Sequelize(database, user, password, {
  host,
  port,
  dialect: "mysql",
  logging: false,
});

// خطا عمداً اینجا catch نمی‌شود تا server.js درباره‌ی آن تصمیم بگیرد
export const connectToDB = async () => {
  await sequelize.authenticate();
  console.log("Database connected successfully!");
};

export default sequelize;
