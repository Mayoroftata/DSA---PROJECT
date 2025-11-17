const mongoose = require("mongoose");

const ActionSchema = new mongoose.Schema(
    {
    action: String,
    type: { type: String, enum: ["do", "undo", "redo"] }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Action", ActionSchema);
