import User from "../models/User.js";
import AppError from "../utils/AppError.js";
import {
  generateAccessToken,
  generateRefreshToken,
  hashPassword,
  verifyPassword,
} from "../utils/auth.js";
import { loginSchema, registerSchema } from "../validators/authValidator.js";

const RegisterUser = async (req, res, next) => {
  const { first_name, last_name, email, password } =
    await registerSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });
  const existUser = await User.findOne({ where: { email } });
  if (existUser) {
    throw new AppError("این کاربر از قبل وجود دارد", 409);
  }

  const hashedPass = await hashPassword(password);
  const userCreated = await User.create({
    first_name,
    last_name,
    email,
    password: hashedPass,
  });
  const accessToken = generateAccessToken({ id: userCreated.id });
  const refreshToken = generateRefreshToken({ id: userCreated.id });
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 15 * 60 * 1000,
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  return res.status(201).json({
    message: "با موفقیت ثبت نام کردید",
    user: { id: userCreated.id, first_name, last_name, email },
    accessToken,
    refreshToken,
  });
};
const loginUser = async (req, res, next) => {
  const { email, password } = await loginSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new AppError("نام کاربری یافت نشد ", 401);
  }
  const isValidPass = await verifyPassword(password, user.password);
  if (!isValidPass) {
    throw new AppError("رمز عبور اشتباه است ", 402);
  }
  const accessToken = generateAccessToken({ id: user.id });
  const refreshToken = generateRefreshToken({ id: user.id });
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 15 * 60 * 1000,
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.status(200).json({
    message: "ورود با موفقیت بود ",
    accessToken,
    refreshToken,
  });
};
const getMe = async (req, res, next) => {
  return res.status(200).json({
    user: req.user,
  });
};
const logoutUser = async (req, res) => {
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path: "/",
  });

  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path: "/",
  });

  return res.status(200).json({
    message: "با موفقیت از حساب کاربری خارج شدید",
  });
};
export { RegisterUser, loginUser, getMe, logoutUser };
