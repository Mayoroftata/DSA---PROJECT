const express = require("express");
const router = express.Router();
const TaskController = require("../controllers/tasks.controller");

router.post("/add", TaskController.addTask);
router.get("/queue", TaskController.viewQueue);
router.delete("/process", TaskController.processTask);

module.exports = router;
