import express from "express";
const tagRouter = express.Router();
import { createTag ,updateTag ,deleteTag } from "../controllers/tag.js";
import getUser from "../middlewares/getUser.js";
tagRouter.route("/").post(getUser, createTag);
tagRouter.route("/:tagId").patch(getUser, updateTag).delete(getUser, deleteTag);
export default tagRouter;
