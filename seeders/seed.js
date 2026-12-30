// ساخت داده‌ی فیک برای محیط توسعه:  npm run seed
// هر اجرا فقط کاربران با دامنه‌ی taskora.test (و پروژه‌ها و تسک‌هایشان) را از نو می‌سازد
// و به بقیه‌ی داده‌ها دست نمی‌زند.
import { Op } from "sequelize";
import sequelize from "../db.js";
import { User, Project, Task } from "../models/index.js";
import { hashPassword } from "../utils/auth.js";

const FAKE_DOMAIN = "taskora.test";
const PASSWORD = "Password123";
const DAY = 24 * 60 * 60 * 1000;

const people = [
  ["سارا", "محمدی", "sara"],
  ["رضا", "کریمی", "reza"],
  ["مریم", "حسینی", "maryam"],
  ["امیر", "جعفری", "amir"],
  ["نگار", "صادقی", "negar"],
  ["حسین", "موسوی", "hossein"],
  ["زهرا", "اکبری", "zahra"],
  ["پویا", "نوری", "pouya"],
  ["الهام", "رحیمی", "elham"],
  ["کیان", "شریفی", "kian"],
  ["نیلوفر", "قاسمی", "niloofar"],
  ["آرش", "یوسفی", "arash"],
  ["Emma", "Wilson", "emma"],
  ["David", "Brown", "david"],
  ["شیما", "باقری", "shima"], // عمداً بدون پروژه و تسک
];

const projectTemplates = [
  ["فروشگاه اینترنتی", "طراحی و پیاده‌سازی فروشگاه آنلاین", ["طراحی صفحه محصول", "اتصال درگاه پرداخت", "پیاده‌سازی سبد خرید", "افزودن کد تخفیف", "رفع باگ محاسبه موجودی", "ساخت پنل سفارش‌ها", "ارسال پیامک تایید سفارش", "بهینه‌سازی تصاویر محصولات"]],
  ["اپلیکیشن موبایل", "نسخه اندروید و iOS", ["طراحی صفحه ورود", "پیاده‌سازی نوتیفیکیشن", "اتصال به API", "حالت تاریک", "رفع کرش در اندروید ۱۲", "انتشار نسخه بتا", "نوشتن تست رابط کاربری", "کاهش حجم خروجی"]],
  ["بازطراحی سایت شرکت", "به‌روزرسانی ظاهر و محتوای سایت", ["تهیه وایرفریم", "انتخاب پالت رنگ", "بازنویسی صفحه درباره ما", "ساخت فرم تماس", "بهینه‌سازی سئو", "ریسپانسیو کردن هدر", "انتقال به هاست جدید", "بررسی سرعت بارگذاری"]],
  ["کمپین بازاریابی", "برنامه‌ریزی و اجرای کمپین فصلی", ["تعیین بودجه", "طراحی بنر", "نوشتن متن تبلیغ", "هماهنگی با اینفلوئنسرها", "تنظیم تقویم محتوا", "ارسال ایمیل تبلیغاتی", "تحلیل نتایج", "تهیه گزارش نهایی"]],
  ["یادگیری بک‌اند", "تمرین Node.js و Express", ["مطالعه میدلورها", "تمرین روابط Sequelize", "پیاده‌سازی JWT", "نوشتن تست واحد", "یادگیری Docker", "تمرین صفحه‌بندی", "مطالعه ایندکس‌های MySQL", "دیپلوی پروژه نمونه"]],
  ["CRM Dashboard", "Internal dashboard for the sales team", ["Design database schema", "Build customer list", "Add export to Excel", "Fix login redirect", "Write API docs", "Add role permissions", "Create sales chart", "Review pull requests"]],
  ["اسباب‌کشی دفتر", "انتقال به دفتر جدید", ["عقد قرارداد اجاره", "خرید میز و صندلی", "راه‌اندازی اینترنت", "بسته‌بندی تجهیزات", "هماهنگی باربری", "اطلاع آدرس جدید به مشتریان", "نصب دوربین", "تحویل دفتر قبلی"]],
  ["کارهای شخصی", null, ["تمدید بیمه ماشین", "نوبت دندان‌پزشکی", "پرداخت قبض‌ها", "خرید هدیه تولد", "ثبت‌نام باشگاه", "مرتب کردن عکس‌ها", "برنامه‌ریزی سفر", "مطالعه کتاب"]],
];

const descriptions = [
  null,
  "جزئیات در جلسه تیم مشخص شد.",
  "قبل از شروع با مدیر پروژه هماهنگ شود.",
  "این مورد جلوی کارهای بعدی را گرفته و باید زودتر انجام شود.",
  "پس از پایان، نتیجه مستند شود.",
  "توضیح طولانی برای تست نمایش متن: ".concat("این تسک چند مرحله دارد و هر مرحله باید جداگانه بررسی و تایید شود. ".repeat(5)).trim(),
];

// بازه‌ی سررسید نسبت به امروز (روز)؛ به نوبت استفاده می‌شوند تا همه‌ی حالت‌ها وجود داشته باشد
const dueRanges = [
  [0, 0], [1, 7], [-7, -1], [8, 30], [-30, -8], [31, 180], [-180, -31], null,
];

const randomInt = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const pick = (items) => items[randomInt(0, items.length - 1)];

const toDateOnly = (date) =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, "0"))
    .join("-");

// تسک‌های گذشته بیشتر انجام‌شده‌اند (بقیه عقب‌افتاده‌اند) و تسک‌های آینده بیشتر شروع‌نشده
const pickStatus = (offset) => {
  if (offset === null) return pick(["todo", "in_progress", "done"]);
  if (offset < 0) return pick(["done", "done", "done", "in_progress", "todo"]);
  if (offset <= 7) return pick(["todo", "in_progress", "in_progress", "done"]);
  return pick(["todo", "todo", "todo", "in_progress", "done"]);
};

// بیشتر تسک‌ها برای صاحب پروژه، بعضی برای دیگران و بعضی بدون مسئول
const pickAssignee = (ownerId, userIds) => {
  const chance = Math.random();
  if (chance < 0.6) return ownerId;
  if (chance < 0.9) return pick(userIds);
  return null;
};

const buildTask = (title, index, project, userIds) => {
  const now = Date.now();
  const range = dueRanges[index % dueRanges.length];
  const offset = range && randomInt(...range);
  const createdAt = new Date(
    now + Math.min(offset ?? 0, 0) * DAY - randomInt(1, 45) * DAY
  );

  return {
    title,
    description: pick(descriptions),
    status: pickStatus(offset),
    priority: pick(["low", "medium", "high"]),
    due_date: offset === null ? null : toDateOnly(new Date(now + offset * DAY)),
    project_id: project.id,
    assignee_id: pickAssignee(project.user_id, userIds),
    createdAt,
    updatedAt: new Date(randomInt(createdAt.getTime(), now)),
  };
};

const seed = async () => {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Seeding is not allowed in production");
  }

  const password = await hashPassword(PASSWORD);

  return sequelize.transaction(async (transaction) => {
    // پروژه‌ها و تسک‌های این کاربران با ON DELETE CASCADE پاک می‌شوند
    await User.destroy({
      where: { email: { [Op.like]: `%@${FAKE_DOMAIN}` } },
      transaction,
    });

    const options = { validate: true, transaction };

    await User.bulkCreate(
      people.map(([first_name, last_name, name]) => ({
        first_name,
        last_name,
        email: `${name}@${FAKE_DOMAIN}`,
        password,
      })),
      options
    );
    const users = await User.findAll({
      where: { email: { [Op.like]: `%@${FAKE_DOMAIN}` } },
      order: [["id", "ASC"]],
      transaction,
    });
    const activeIds = users
      .filter((user) => user.email !== `shima@${FAKE_DOMAIN}`)
      .map((user) => user.id);

    let projectCount = 0;
    const tasks = [];

    for (const [userIndex, userId] of activeIds.entries()) {
      // هر کاربر ۴ پروژه‌ی متفاوت دارد
      for (let i = 0; i < 4; i++) {
        const [title, description, taskTitles] =
          projectTemplates[(userIndex + i * 2) % projectTemplates.length];
        const createdAt = new Date(Date.now() - randomInt(226, 400) * DAY);
        const project = await Project.create(
          { title, description, user_id: userId, createdAt },
          { transaction }
        );
        projectCount++;

        // پروژه‌ی آخرِ یک‌سوم کاربران عمداً خالی است
        if (i === 3 && userIndex % 3 === 0) continue;

        taskTitles.forEach((taskTitle, index) =>
          tasks.push(buildTask(taskTitle, index + i, project, activeIds))
        );
      }
    }

    await Task.bulkCreate(tasks, options);
    return { users: users.length, projects: projectCount, tasks: tasks.length };
  });
};

try {
  console.log("Seeded:", await seed());
  console.log(`Login with e.g. sara@${FAKE_DOMAIN} / ${PASSWORD}`);
} catch (error) {
  console.error("Seeding failed:", error);
  process.exitCode = 1;
} finally {
  await sequelize.close();
}
