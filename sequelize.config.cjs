require("dotenv").config({ quiet: true });

// تنظیمات اتصال برای sequelize-cli (خود برنامه از config.js استفاده می‌کند)
const database = {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  dialect: "mysql",
};

module.exports = { development: database, production: database };
