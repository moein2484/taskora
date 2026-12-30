import {
  createTask,
  getTasksByProject,
  deleteTask,
  updatedTask,
  getTaskStatistics,
  getStatistics,
} from "../controllers/tasks.js";
import express from "express";
import getUser from "../middlewares/getUser.js";

const routerTask = express.Router();

routerTask.route("/").post(getUser, createTask).get(getUser, getTaskStatistics);
routerTask
  .route("/:id")
  .delete(getUser, deleteTask)
  .patch(getUser, updatedTask);
routerTask.route("/project/:projectId").get(getUser, getTasksByProject);
routerTask.route("/statistics").get(getUser, getStatistics);
export default routerTask;
