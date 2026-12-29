import { Project } from "../models/index.js";
import AppError from "../utils/AppError.js";
import {
  createProjectSchema,
  updateProjectSchema,
} from "../validators/projectValidator.js";

const createProject = async (req, res, next) => {
  const { title, description } = await createProjectSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });
  const project = await Project.create({
    title,
    description,
    user_id: req.user.id,
  });
  return res.status(201).json({
    project,
    message: "پروژه با موفقیت ساخته شد ",
  });
};
const getProjectUser = async (req, res, next) => {
  const projectList = await Project.findAll({
    where: { user_id: req.user.id },
  });
  return res.status(200).json({
    projectList,
  });
};
const deleteProject = async (req, res, next) => {
  const { projectId } = req.params;
  const project = await Project.findByPk(projectId);
  if (!project) {
    throw new AppError("پروژه پیدا نشد", 404);
  }
  if (req.user.id != project.user_id) {
    throw new AppError("این پروژه برای شما نیست", 403);
  }
  const result = await Project.destroy({
    where: {
      id: projectId,
    },
  });
  return res.status(200).json({
    result,
  });
};

const updateProject = async (req, res) => {
  const { projectId } = req.params;
  const project = await Project.findByPk(projectId);
  if (!project) {
    throw new AppError("پروژه پیدا نشد", 404);
  }
  if (req.user.id != project.user_id) {
    throw new AppError("این پروژه برای شما نیست", 403);
  }
  const { title, description } = await updateProjectSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  await project.update({
    title,
    description,
  });
  return res.status(200).json({
    message: "پروژه با موفقیت ویرایش شد",
    project,
  });
};

export { createProject, getProjectUser, deleteProject, updateProject };
