const express = require("express");
const router = express.Router();
const Ctrl = require("../controllers/undoRedo.controller");

router.post("/perform", Ctrl.perform);
router.post("/undo", Ctrl.undo);
router.post("/redo", Ctrl.redo);

module.exports = router;
