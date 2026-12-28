import * as yup from "yup";
import { updateObject } from "./common.js";

const title = yup
  .string()
  .trim()
  .min(3, "عنوان حداقل ۳ کاراکتر است")
  .max(150, "عنوان حداکثر ۱۵۰ کاراکتر است");
const description = yup.string().trim().nullable();

export const createProjectSchema = yup.object({
  title: title.required("عنوان الزامی است"),
  description,
});
export const updateProjectSchema = updateObject({ title, description });
