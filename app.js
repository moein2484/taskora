import e from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import AppError from "./utils/AppError.js";
import errorHandler from "./middlewares/errorHandler.js";
import authRouter from "./routes/auth.js";
import projectRouter from "./routes/project.js";
import taskRouter from "./routes/task.js";
const app = e();
app.use(cors());
app.use(e.json());
app.use(cookieParser());
app.use(e.urlencoded({ extended: true }));
app.use("/api/auth", authRouter);
app.use("/api/project", projectRouter);
app.use("/api/task", taskRouter);
app.use((req, res, next) => next(new AppError("مسیر پیدا نشد", 404)));
app.use(errorHandler); // همیشه آخر
export default app;
