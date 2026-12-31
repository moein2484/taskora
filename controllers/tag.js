import { Tag } from "../models/index.js";
import {createTagSchema} from "../validators/tagValidator.js";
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


export { createTag };
