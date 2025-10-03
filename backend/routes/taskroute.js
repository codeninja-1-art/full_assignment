//importthe express for creates routes express is the web framework tou are using to handle HTTP requests like GET,POST,PATCH,DELETE
const express = require("express");
const router = express.Router();//Creates a router instances from express its use for grouping related routes
const { createTask, getTasks,getSingleTask,updateTask,deleteTask } = require("../controllers/taskcontroller"); //import functions from your controller file using destructuring

router.post("/", createTask);//creates a new task
router.get("/", getTasks);//fetch all tasks
router.get("/:id", getSingleTask);//get single task
router.patch("/:id",updateTask);//updates an existing task by id
router.delete("/:id",deleteTask);//delete task

module.exports = router; //exports the router
