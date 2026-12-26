const express = require("express");
const authMiddleWare = require("../middleware/authMiddleware");

const router = express.Router();
const { createTask, getAllTasks, getTask, updateTask, deleteTask } = require("../controllers/taskController");


router.post("/tasks", authMiddleWare, createTask);
router.get("/tasks", authMiddleWare, getAllTasks);
router.get("/task/:id", authMiddleWare, getTask);
router.put("/task/:id", authMiddleWare, updateTask);
router.delete("/task/:id", authMiddleWare, deleteTask)
module.exports = router;