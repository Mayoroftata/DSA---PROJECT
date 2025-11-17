const express = require("express");
const router = express.Router();
const Ctrl = require("../controllers/contacts.controller");

router.post("/add", Ctrl.addContact);
router.get("/:name", Ctrl.getContact);
router.put("/:name", Ctrl.updateContact);
router.delete("/:name", Ctrl.deleteContact);

module.exports = router;
