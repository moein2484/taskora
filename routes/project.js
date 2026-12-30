import e from "express";
import {
  createProject,
  deleteProject,
  getProjectTask,
  getProjectUser,
  updateProject,
} from "../controllers/project.js";
import getUser from "../middlewares/getUser.js";
const projectRouter = e.Router();
projectRouter
  .route("/")
  .post(getUser, createProject)
  .get(getUser, getProjectUser);
projectRouter
  .route("/taskCount")
  .get(getUser, getProjectTask);
projectRouter
  .route("/:projectId")
  .delete(getUser, deleteProject)
  .patch(getUser, updateProject);
export default projectRouter;
