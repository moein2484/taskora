import express from "express";
const tagRouter = express.Router();
import { createTag ,updateTag ,deleteTag, addTagToTask } from "../controllers/tag.js";
import getUser from "../middlewares/getUser.js";
tagRouter.route("/").post(getUser, createTag);
tagRouter.route("/:tagId").patch(getUser, updateTag).delete(getUser, deleteTag);
tagRouter.route("/taskTag").post(getUser,addTagToTask)
export default tagRouter;
