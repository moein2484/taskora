// ساخت تگ‌های فیک برای محیط توسعه:  npm run seed:tags
// تگ‌هایی که از قبل وجود دارند تغییر نمی‌کنند و چیزی پاک نمی‌شود.
import sequelize from "../db.js";
import { Tag } from "../models/index.js";

const tags = [
  { name: "فوری", color: "#EF4444" },
  { name: "باگ", color: "#DC2626" },
  { name: "ویژگی جدید", color: "#22C55E" },
  { name: "بهبود", color: "#10B981" },
  { name: "طراحی", color: "#EC4899" },
  { name: "فرانت‌اند", color: "#3B82F6" },
  { name: "بک‌اند", color: "#6366F1" },
  { name: "دیتابیس", color: "#8B5CF6" },
  { name: "امنیت", color: "#B91C1C" },
  { name: "تست", color: "#F59E0B" },
  { name: "مستندات", color: "#64748B" },
  { name: "جلسه", color: "#06B6D4" },
  { name: "تحقیق", color: "#0EA5E9" },
  { name: "بازاریابی", color: "#F97316" },
  { name: "مالی", color: "#84CC16" },
  { name: "شخصی", color: "#A855F7" },
  { name: "منتظر تایید", color: "#EAB308" },
  { name: "متوقف شده", color: "#78716C" },
  { name: "API", color: "#14B8A6" },
  { name: "DevOps", color: "#0F766E" },
];

try {
  let created = 0;

  for (const { name, color } of tags) {
    const [, isNew] = await Tag.findOrCreate({
      where: { name },
      defaults: { color },
    });
    if (isNew) created++;
  }

  console.log(`Tags created: ${created}, already existed: ${tags.length - created}`);
} catch (error) {
  console.error("Seeding tags failed:", error.message || error.name);
  process.exitCode = 1;
} finally {
  await sequelize.close();
}
