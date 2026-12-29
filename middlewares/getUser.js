import { User } from "../models/index.js";
import { verifyToken } from "../utils/auth.js";

const getUser = async (req, res, next) => {
  try {
    const token = req.cookies.accessToken;

    if (!token) {
      return res.status(401).json({
        message: "لطفا وارد حساب کاربری خود شوید",
      });
    }

    const decodedToken = await verifyToken(token);

    const user = await User.findByPk(decodedToken.id, {
      attributes: {
        exclude: ["password"],
      },
    });

    if (!user) {
      return res.status(401).json({
        message: "کاربر پیدا نشد",
      });
    }

    req.user = user;

    next();
  } catch (error) {
    next(error);
  }
};

export default getUser;