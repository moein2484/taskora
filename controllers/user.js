import { Task, User } from "../models/index.js";
import { fn, col } from "sequelize";
const countUserTask = async (req, res, next) => {
  const taskCountUser = await User.findAll({
    attributes: [
      "id",
      "first_name",
      "last_name",
      [fn("COUNT", col("assignedTasks.id")), "taskCount"],
    ],
    include: [{ model: Task, as: "assignedTasks", attributes: [] }],
    group: ["User.id", "User.first_name", "User.last_name"],
  });


  
  return res.status(200).json({
    taskCountUser,
  });
};
export { countUserTask };
