const express = require("express");
const router = express.Router();
const Ctrl = require("../controllers/visitors.controller");

router.post("/add", Ctrl.addVisitor);
router.get("/list", Ctrl.getVisitors);

module.exports = router;
