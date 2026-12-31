import { Tag } from "../models/index.js";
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
export { createTag, updateTag, deleteTag };
