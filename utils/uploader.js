
import multer from "multer";
import path from "path";
import { randomUUID } from "crypto";
import fs from "fs/promises";
import sharp from "sharp";

const imageDir = path.join(
  process.cwd(),
  "public",
  "courses",
  "images",
);

const videoDir = path.join(
  process.cwd(),
  "public",
  "courses",
  "videos",
);

// ایجاد پوشه‌ها در صورت نبودن
await Promise.all([
  fs.mkdir(imageDir, { recursive: true }),
  fs.mkdir(videoDir, { recursive: true }),
]);

// نام تصادفی فایل
const randomFileName = (req, file, cb) => {
  cb(null, `${randomUUID()}${path.extname(file.originalname).toLowerCase()}`);
};

// بررسی نوع فایل
const createFileFilter = (validMimeTypes, message) => (req, file, cb) => {
  if (!validMimeTypes.includes(file.mimetype)) {
    const error = new Error(message);
    error.status = 422;
    return cb(error);
  }

  cb(null, true);
};

// آپلود اولیه تصاویر در حافظه
const imgUploader = multer({
  storage: multer.memoryStorage(),

  fileFilter: createFileFilter(
    ["image/jpeg", "image/png"],
    "فقط تصاویر JPG و PNG مجاز هستند",
  ),

  limits: {
    fileSize: 3 * 1024 * 1024,
  },
});

// پردازش و ذخیره تصاویر با Sharp
const processImage = async (req, res, next) => {
  if (!req.file) return next();

  let filename;

  try {
    const metadata = await sharp(req.file.buffer).metadata();

    // بررسی واقعی فرمت تصویر
    if (!["jpeg", "png"].includes(metadata.format)) {
      const error = new Error("فرمت تصویر معتبر نیست");
      error.status = 422;
      throw error;
    }

    filename = `${randomUUID()}.webp`;

    await sharp(req.file.buffer)
      .rotate()
      .resize({
        width: 1200,
        height: 1200,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({
        quality: 80,
      })
      .toFile(path.join(imageDir, filename));

    // اطلاعات فایل پردازش شده
    req.file.filename = filename;
    req.file.path = path.join(imageDir, filename);
    req.file.mimetype = "image/webp";
    req.file.size = (await fs.stat(req.file.path)).size;

    next();
  } catch (error) {
    // پاک کردن فایل در صورت بروز خطا بعد از ذخیره
    if (filename) {
      await fs.unlink(path.join(imageDir, filename)).catch(() => {});
    }

    next(error);
  }
};

// آپلود ویدئوها (بدون تغییر)
const videoUploader = multer({
  storage: multer.diskStorage({
    destination: videoDir,
    filename: randomFileName,
  }),

  fileFilter: createFileFilter(
    ["video/mp4", "video/webm", "video/quicktime"],
    "فقط ویدئوهای MP4، WebM و MOV مجاز هستند",
  ),

  limits: {
    fileSize: 1024 * 1024 * 1024,
  },
});

export {
  videoUploader,
  imgUploader,
  processImage,
};
