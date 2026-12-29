import e from "express";
import { getMe, loginUser, logoutUser, RegisterUser } from "../controllers/auth.js";
import getUser from "../middlewares/getUser.js";
const authRouter = e.Router();
authRouter.route("/register").post(RegisterUser);
authRouter.route("/login").post(loginUser);
authRouter.route("/me").get(getUser, getMe);
authRouter.route("/logout").post(getUser, logoutUser);
export default authRouter;
