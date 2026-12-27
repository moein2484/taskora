import { hash, compare } from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../config.js";
const hashPassword = async (pass) => {
  const passHash = await hash(pass, 12);
  return passHash;
};
const generateAccessToken = ({ id }) => {
  return jwt.sign({ id }, config.auth.accessTokenSecretKey, {
    expiresIn: config.auth.accessTokenExpiresInSeconds,
  });
};

const generateRefreshToken = ({ id }) => {
  return jwt.sign({ id }, config.auth.refreshTokenSecretKey, {
    expiresIn: config.auth.refreshTokenExpiresInSeconds,
  });
};
const verifyPassword = async (pass, hashedPass) => {
  const isValid = await compare(pass, hashedPass);
  return isValid;
};
const verifyToken = async (token) => {
  try {
    const isValid = jwt?.verify(token, config.auth.accessTokenSecretKey);
    return isValid;
  } catch (err) {
    return false;
  }
};
export {
  hashPassword,
  generateAccessToken,
  generateRefreshToken,
  verifyPassword,
  verifyToken,
};
