import express from "express";
import getUser from "../middlewares/getUser.js";
import { countUserTask} from "../controllers/user.js"
const userRouter = express.Router();
userRouter.route("/taskCount").get(getUser,countUserTask)
export default userRouter;