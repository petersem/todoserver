import { TaskModel } from "../models/TaskModel.mjs"

export class TaskController {

    static viewTaskList(req, res) {
        let taskItems = TaskModel.select();
        taskItems.forEach(task => {
            let status = (task.isCompleted == true) ? "checked" : "";
            task.isCompleted = status;
        })
        res.status(200);
        res.render('tasks', {
            title: "Yoda's Task List",
            data: taskItems
        });
    }

    static addTaskItem(req, res) {
        TaskModel.insert(new TaskModel(req.body.textNewTask, false));
        res.status(201);
        res.redirect("/task/list");
    }

    static deleteTaskItem(req, res) {
        // split out uuid properties from object and put into an array we can work with.
        // just in case we have any records loaded in that were completed
        let keyArray = Object.keys(req.body).map(function(key) {
            return [key, req.body[key]];
        })

        keyArray.forEach(id => {
            TaskModel.delete((task) => task.id == id[0] );
        });
        res.status(204);
        res.redirect("/task/list");
    }
}