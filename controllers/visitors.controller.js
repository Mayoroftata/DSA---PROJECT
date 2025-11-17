const Visitors = require("../datastructures/visitorSet");
const Visitor = require("../models/Visitor");

exports.addVisitor = async (req, res) => {
    const { id } = req.body;

    Visitors.add(id);

    await Visitor.updateOne(
    { identifier: id },
    { identifier: id },
    { upsert: true }
    );

    const total = await Visitor.countDocuments();

    res.json({ message: "Visitor added", total });
};

exports.getVisitors = async (req, res) => {
    const dbVisitors = await Visitor.find();
    if (!dbVisitors.length) {
        return res.json({ message: "No visitors found" });
    }
    res.json({ visitors: dbVisitors });
};
