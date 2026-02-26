import { DataModel } from "./DataModel.mjs";
import crypto from 'crypto';

export class TaskModel extends DataModel {
    id;
    description;
    isCompleted;
    
    constructor(description) {
        super();
        this.id = crypto.randomUUID();
        this.description = description;
        this.isCompleted = false;
    }

    static getTaskStatus(id) {
        const result = this.select(task => task.id == id)
        
        if (result.length > 0) {
            return result[0].isCompleted
        } else {
            return 0
        }
    }
}

// Load static sample data. In the future we will use a database instead.
TaskModel.setDataSource([
    new TaskModel("Send 'get well' card to Anikin"), 
    new TaskModel("Polish C3PO"), 
    new TaskModel("Scrap R2D2"), 
    new TaskModel("Compare light sabres with Darth Sideous"), 
    new TaskModel("Execute order 66"), 
    new TaskModel("Look at real estate on Dagobah"), 
    new TaskModel("Separate the Jedi Order from the Republic"), 
]);