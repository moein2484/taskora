import * as yup from "yup";
import { updateObject } from "./common.js";

const name = yup
  .string()
  .trim()
  .min(2, "نام حداقل ۲ کاراکتر است")
  .max(50, "نام حداکثر ۵۰ کاراکتر است");
const color = yup
  .string()
  .matches(/^#[0-9A-Fa-f]{6}$/, "رنگ باید Hex باشد، مثل #6366F1");

export const createTagSchema = yup.object({
  name: name.required("نام الزامی است"),
  color,
});
export const updateTagSchema = updateObject({ name, color });
