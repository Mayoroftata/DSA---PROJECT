const mongoose = require("mongoose");

const VisitorSchema = new mongoose.Schema(
    { identifier: { type: String, unique: true } },
    { timestamps: true }
);

module.exports = mongoose.model("Visitor", VisitorSchema);
