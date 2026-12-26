
const express = require("express");
const router = express.Router();

const authMiddleWare = require("../middleware/authMiddleware");
const getDashboard = require("../controllers/dashboardController");

router.get("/", authMiddleWare, getDashboard);

module.exports = router;
