import {
  createTask,
  getTasksByProject,
  deleteTask,
  updatedTask,
} from "../controllers/tasks.js";
import express from "express";
import getUser from "../middlewares/getUser.js";

const routerTask = express.Router();

routerTask.route("/").post(getUser, createTask);
routerTask
  .route("/:id")
  .delete(getUser, deleteTask)
  .patch(getUser, updatedTask);
routerTask.route("/project/:projectId").get(getUser, getTasksByProject);

export default routerTask;
