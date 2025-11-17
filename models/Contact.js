const mongoose = require("mongoose");

const ContactSchema = new mongoose.Schema(
    {
        name: { type: String, unique: true },
        phone: String
    },
    { timestamps: true }
);

module.exports = mongoose.model("Contact", ContactSchema);
