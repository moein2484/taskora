import { Tag, Task } from "../models/index.js";
import AppError from "../utils/AppError.js";
import {
  createTagSchema,
  updateTagSchema,
} from "../validators/tagValidator.js";
const createTag = async (req, res) => {
  const { name, color } = await createTagSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });
  const tag = await Tag.create({
    name,
    color,
    user_id: req.user.id,
  });
  return res.status(201).json({
    tag,
    message: "تگ با موفقیت ساخته شد",
  });
};
const updateTag = async (req, res) => {
  const { tagId } = req.params;
  const { name, color } = await updateTagSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });
  const tag = await Tag.findByPk(tagId);
  if (!tag) {
    throw new AppError("تگ پیدا نشد", 404);
  }
  await tag.update({
    name,
    color,
  });
  return res.status(200).json({
    tag,
    message: "تگ با موفقیت بروزرسانی شد",
  });
};
const deleteTag = async (req, res) => {
  const { tagId } = req.params;
  const tag = await Tag.findByPk(tagId);
  if (!tag) {
    throw new AppError("تگ پیدا نشد", 404);
  }
  await tag.destroy();
  return res.status(200).json({
    message: "تگ با موفقیت حذف شد",
  });
};
const addTagToTask = async (req, res) => {
  const { tagId, taskId } = req.body;
  const task = await Task.findByPk(taskId);
  if (!task) {
    throw new AppError("تسک پیدا نشد", 404);
  }
  if (task.assignee_id != req.user.id) {
    throw new AppError("شما اجازه دسترسی به این تسک را ندارید", 403);
  }
  const tag = await Tag.findByPk(tagId);
  if (!tag) {
    throw new AppError("تگ پیدا نشد", 404);
  }
  await task.addTag(tag);
  return res.status(200).json({ message: "تگ به تسک اضافه شد" });
};

export { createTag, updateTag, deleteTag ,addTagToTask };
