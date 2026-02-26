import express from 'express';
import { TaskController } from '../controllers/TaskController.mjs';

const taskRoutes = express.Router();

taskRoutes.get("/list", TaskController.viewTaskList);
taskRoutes.post("/add", TaskController.addTaskItem);
taskRoutes.post("/delete", TaskController.deleteTaskItem);
// no update yet

export default taskRoutes