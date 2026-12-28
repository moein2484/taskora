import db from "../db.js";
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

    // دریافت اطلاعات کاربر
    const [users] = await db.execute("SELECT * FROM users WHERE id = ?", [
      decodedToken.id,
    ]);

    if (!users.length) {
      return res.status(401).json({
        message: "کاربر پیدا نشد",
      });
    }

    // قرار دادن اطلاعات کاربر در Request
    req.user = users[0];

    next();
  } catch (error) {
    return res.status(401).json({
      message: "توکن نامعتبر یا منقضی شده است",
      error,
    });
  }
};

export default getUser;
