import express from 'express';
import path from 'path';
import taskRoutes from './routes/tasks.mjs';
import homeRoute from './routes/home.mjs';

const app = express();  // setup express app
app.set("views", path.join(import.meta.dirname, "/views")); // define where the views are
app.set("view engine", "ejs");  // use ejs for the view engine
app.use(express.json());  // handle json payloads that come in
app.use(express.urlencoded({ extended: true }));  // handle querystring nested data inputs
app.use(express.static("src/public"));  // handle any static images, stylesheets, etc.

// add top-level routes
app.use("/", homeRoute);
app.use("/task", taskRoutes);

// start listening on a specified port 
let port = 3000;
app.listen(port, () => {
    console.log(`Express app listening on port ${port}`)
});




