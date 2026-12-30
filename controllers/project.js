import { col, fn, literal, Op } from "sequelize";
import { Project, Task, User } from "../models/index.js";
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
const getProjectTask = async (req, res) => {
  const project = await Project.findAll({
    where: {
      user_id: req.user.id,
    },
    attributes: [
      "id",
      "title",
      "description",
      [fn("COUNT", col("tasks.id")), "taskCount"],
      [
        literal("COUNT(CASE WHEN tasks.status = 'done' THEN 1 END)"),
        "doneCount",
      ],
    ],
    include: [{ model: Task, as: "tasks", attributes: [] }],
    group: ["Project.id", "Project.title", "Project.description"],
  });
  return res.status(200).json({
    project,
  });
};
const getProjecAllDetails = async (req, res, next) => {
  const search = String(req.query.search ?? "").trim();
  console.log({ search });
  const where = {};
  if (search) {
    where.title = { [Op.like]: `%${search}%` };
  }

  const projectList = await Project.findAll({
    where,
    attributes: [
      "id",
      "title",
      "description",
      [fn("COUNT", col("tasks.id")), "taskCount"],
      [
        literal("COUNT(CASE WHEN tasks.status = 'done' THEN 1 END)"),
        "doneCount",
      ],
    ],
    include: [
      { model: User, as: "owner", attributes: ["first_name", "last_name"] },
      { model: Task, as: "tasks", attributes: [] },
    ],
    group: ["Project.id"],
  });
  return res.status(200).json({
    projectList,
  });
};
export {
  createProject,
  getProjectUser,
  deleteProject,
  updateProject,
  getProjectTask,
  getProjecAllDetails,
};
