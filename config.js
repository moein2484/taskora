import dotenv from "dotenv"

dotenv.config();

const config = {
  database: {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT),
  },

  auth: {
    accessTokenSecretKey: process.env.ACCESS_TOKEN_SECRET_KEY,
    refreshTokenSecretKey: process.env.REFRESH_TOKEN_SECRET_KEY,
    accessTokenExpiresInSeconds: Number(
      process.env.ACCESS_TOKEN_EXPIRES_IN_SECONDS
    ),
    refreshTokenExpiresInSeconds: Number(
      process.env.REFRESH_TOKEN_EXPIRES_IN_SECONDS
    ),
  },
};

export default config;