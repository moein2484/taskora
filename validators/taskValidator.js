import * as yup from "yup";
import { idField, updateObject } from "./common.js";

const isRealDate = (value) => {
  if (value == null) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

const title = yup
  .string()
  .trim()
  .min(3, "عنوان حداقل ۳ کاراکتر است")
  .max(150, "عنوان حداکثر ۱۵۰ کاراکتر است");
const fields = {
  description: yup.string().trim().nullable(),
  status: yup
    .string()
    .oneOf(["todo", "in_progress", "done"], "وضعیت معتبر نیست"),
  priority: yup.string().oneOf(["low", "medium", "high"], "اولویت معتبر نیست"),
  due_date: yup
    .string()
    .nullable()
    .test("date", "تاریخ باید معتبر و به شکل YYYY-MM-DD باشد", isRealDate),
  assignee_id: idField("شناسه‌ی مسئول").nullable(),
};

export const createTaskSchema = yup.object({
  title: title.required("عنوان الزامی است"),
  project_id: idField("شناسه‌ی پروژه").required("شناسه‌ی پروژه الزامی است"),
  ...fields,
});
export const updateTaskSchema = updateObject({ title, ...fields });
