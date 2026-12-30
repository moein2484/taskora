import { Project, Task, User } from "../models/index.js";
import AppError from "../utils/AppError.js";
import { Op, fn, col } from "sequelize";
import {
  createTaskSchema,
  updateTaskSchema,
} from "../validators/taskValidator.js";
import { getFutureDate, getPastDate } from "../utils/helper.js";
const createTask = async (req, res, next) => {
  const { title, description, status, priority, due_date, project_id } =
    await createTaskSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });
  const project = await Project.findByPk(project_id);
  if (!project) {
    return res.status(404).json({ message: "پروژه یافت نشد" });
  }
  if (project.user_id !== req.user.id) {
    return res
      .status(403)
      .json({ message: "شما اجازه دسترسی به این پروژه را ندارید" });
  }
  const task = await Task.create({
    title,
    description,
    status,
    priority,
    due_date,
    project_id,
    assignee_id: req.user.id,
  });
  return res.status(201).json({ message: "تسک شما با موفقیت ساخته شد", task });
};
const getTasksByProject = async (req, res, next) => {
  const { projectId } = req.params;
  const project = await Project.findByPk(projectId);
  if (!project) {
    return res.status(404).json({ message: "پروژه یافت نشد" });
  }
  if (project.user_id !== req.user.id) {
    return res
      .status(403)
      .json({ message: "شما اجازه دسترسی به این پروژه را ندارید" });
  }
  const tasks = await Task.findAll({ where: { project_id: projectId } });
  return res
    .status(200)
    .json({ message: "تسک‌ها با موفقیت دریافت شدند", tasks });
};
const deleteTask = async (req, res, next) => {
  const { id } = req.params;
  const task = await Task.findOne({ where: { id } });
  if (!task) {
    throw new AppError("این تسک یاقت نشد", 409);
  }
  if (task.assignee_id != req.user.id) {
    throw new AppError("شما اجازه دسترسی به این تسک را ندارید", 403);
  }
  const result = await Task.destroy({ where: { id } });
  return res.status(200).json({ message: "تسک‌ها با موفقیت حذف شد ", result });
};
const updatedTask = async (req, res, next) => {
  const { id } = req.params;
  const { title, description, status, priority, due_date } =
    await updateTaskSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });
  const task = await Task.findOne({ where: { id } });
  if (!task) {
    throw new AppError("این تسک یاقت نشد", 409);
  }
  if (task.assignee_id != req.user.id) {
    throw new AppError("شما اجازه دسترسی به این تسک را ندارید", 403);
  }
  await task.update({ title, description, status, priority, due_date });
  return res.status(200).json({
    message: "تسک با موفقیت ویرایش شد",
    task,
  });
};
const getTaskStatistics = async (req, res, next) => {
  const period = Number(req.query.period);
  const today = new Date();
  const pastDate = getPastDate(period);
  const futureDate = getFutureDate(period);
  console.log({ today });
  console.log({ futureDate });
  const tasks = await Task.count({
    attributes: ["due_date"],
    group: ["due_date"],

    where: {
      assignee_id: req.user.id,
      due_date: {
        [Op.between]: [
          today.toISOString().slice(0, 10),
          futureDate.toISOString().slice(0, 10),
        ],
      },
    },
  });
  return res.status(200).json({
    tasks,
  });
};
const getStatistics = async (req, res, next) => {
  const project = await Project.count({
    where: { user_id: req.user.id },
  });
  const taskStatistics = await Task.count({
    attributes: ["status"],
    group: ["status"],
    where: {
      assignee_id: req.user.id,
    },
  });
  const statistics = [...taskStatistics, { status: "project", count: project }];
  return res.status(200).json({
    statistics,
  });
};
const getTaskBackward = async (req, res, next) => {
  const today = new Date().toISOString().slice(0, 10);
  const taskBackward = await Task.findAll({
    where: {
      due_date: { [Op.lt]: today },
      status: { [Op.ne]: "done" },
    },
    include: [
      { model: User, as: "assignee", attributes: ["first_name", "last_name"] },
    ],
  });
  return res.status(200).json({
    taskBackward,
  });
};
export {
  createTask,
  getTasksByProject,
  deleteTask,
  updatedTask,
  getTaskStatistics,
  getStatistics,
  getTaskBackward
};
