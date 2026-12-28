import app from "./app.js";
import config from "./config.js";
import sequelize, { connectToDB } from "./db.js";

const SHUTDOWN_TIMEOUT_MS = 10_000;

let server;
let isShuttingDown = false;

// خاموش شدن برنامه: اول سرور HTTP، بعد اتصال‌های دیتابیس
const shutdown = (reason, exitCode = 0) => {
  if (isShuttingDown) return;
  isShuttingDown = true;

  console.log(`${reason}: shutting down...`);

  // اگر درخواستی تمام نشد، برنامه برای همیشه منتظر نمی‌ماند
  setTimeout(() => {
    console.error("Shutdown timed out. Forcing exit.");
    process.exit(1);
  }, SHUTDOWN_TIMEOUT_MS).unref();

  const closeDatabase = async () => {
    try {
      await sequelize.close();
      console.log("Database connections closed.");
    } catch (error) {
      console.error("Database shutdown error:", error);
      exitCode = 1;
    }

    process.exit(exitCode);
  };

  if (server?.listening) {
    server.close(closeDatabase);
  } else {
    closeDatabase();
  }
};

// مدیریت خطاهای پیش‌بینی‌نشده؛ وضعیت برنامه دیگر قابل اعتماد نیست
process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
  process.exit(1);
});

// مدیریت Promiseهای بدون catch
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection:", reason);
  shutdown("UNHANDLED_REJECTION", 1);
});

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

// سرور فقط بعد از اتصال موفق به دیتابیس شروع به کار می‌کند
const startServer = async () => {
  try {
    await connectToDB();
  } catch (error) {
    console.error("Database connection failed:", error);
    shutdown("STARTUP_FAILED", 1);
    return;
  }

  // اگر هنگام اتصال به دیتابیس دستور توقف رسیده باشد
  if (isShuttingDown) return;

  const { port } = config.server;

  // در Express 5 خطای listen (مثل اشغال بودن پورت) به همین callback می‌رسد
  server = app.listen(port, (error) => {
    if (error) {
      console.error("Server failed to start:", error);
      shutdown("STARTUP_FAILED", 1);
      return;
    }

    console.log(`Server is running on port ${port}`);
  });
};

startServer();
