const express = require("express");


const { createProject, getAllProjects, getProject, updateProject, deleteProject } = require("../controllers/projectController");
const authMiddleWare = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/projects", authMiddleWare, createProject);
router.get("/projects", authMiddleWare, getAllProjects);
router.get("/project/:id", authMiddleWare, getProject);
router.put("/project/:id", authMiddleWare, updateProject);
router.delete("/project/:id", authMiddleWare, deleteProject);


module.exports = router;