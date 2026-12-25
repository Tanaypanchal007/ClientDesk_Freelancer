const express = require("express");

const { createClient, getAllClients, getSingleClient, updateClient, deleteClient } = require("../controllers/clientController");
const authMiddleWare = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/clients", authMiddleWare, createClient);
router.get("/clients", authMiddleWare, getAllClients)
router.get("/client/:id", authMiddleWare, getSingleClient);
router.put("/client/:id", authMiddleWare, updateClient);
router.delete("/client/:id", authMiddleWare, deleteClient);


module.exports = router