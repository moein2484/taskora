import express from 'express';
const tagRouter = express.Router();
import {createTag} from '../controllers/tag.js';
import getUser from '../middlewares/getUser.js';
tagRouter.route("/").post(getUser , createTag);
export default tagRouter;