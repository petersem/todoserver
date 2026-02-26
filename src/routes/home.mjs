import express from 'express';
// import { TaskController } from '../controllers/TaskController.mjs';

let homeRoute = express.Router();

homeRoute.get("/", (req, res) => {
    res.render('home', { title: "Yoda's App" });
    }
);

export default homeRoute;