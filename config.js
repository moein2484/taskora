import dotenv from "dotenv";

dotenv.config({ quiet: true });

const errors = [];

// متغیر متنی؛ اگر مقدار پیش‌فرض نداشته باشد اجباری است
const getString = (name, defaultValue) => {
  const value = process.env[name]?.trim() || defaultValue;

  if (value === undefined) {
    errors.push(`${name} is required`);
  }

  return value;
};

// متغیر عددی؛ فقط عدد صحیح در بازه‌ی مجاز پذیرفته می‌شود
const getInteger = (
  name,
  { defaultValue, min = 1, max = Number.MAX_SAFE_INTEGER } = {}
) => {
  const rawValue = getString(name, defaultValue);

  if (rawValue === undefined) return undefined;

  const value = Number(rawValue);

  if (!Number.isInteger(value) || value < min || value > max) {
    errors.push(`${name} must be an integer between ${min} and ${max}`);
  }

  return value;
};

const config = {
  server: {
    port: getInteger("PORT", { defaultValue: 3000, max: 65535 }),
  },

  database: {
    host: getString("DB_HOST"),
    port: getInteger("DB_PORT", { defaultValue: 3306, max: 65535 }),
    user: getString("DB_USER"),
    // رمز خالی در محیط توسعه مجاز است، پس اجباری نیست
    password: process.env.DB_PASSWORD ?? "",
    database: getString("DB_NAME"),
  },

  auth: {
    accessTokenSecretKey: getString("ACCESS_TOKEN_SECRET_KEY"),
    refreshTokenSecretKey: getString("REFRESH_TOKEN_SECRET_KEY"),
    accessTokenExpiresInSeconds: getInteger("ACCESS_TOKEN_EXPIRES_IN_SECONDS"),
    refreshTokenExpiresInSeconds: getInteger(
      "REFRESH_TOKEN_EXPIRES_IN_SECONDS"
    ),
  },
};

// اگر تنظیمات ناقص باشد، برنامه همان ابتدا با پیام واضح متوقف می‌شود
if (errors.length > 0) {
  throw new Error(`Invalid environment variables:\n- ${errors.join("\n- ")}`);
}

export default config;
