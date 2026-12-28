import * as yup from "yup";
import { idField } from "./common.js";

const content = yup.string().trim().required("متن کامنت الزامی است");

export const createCommentSchema = yup.object({
  content,
  task_id: idField("شناسه‌ی وظیفه").required("شناسه‌ی وظیفه الزامی است"),
});
export const updateCommentSchema = yup.object({ content });
