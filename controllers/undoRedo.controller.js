const UndoRedo = require("../datastructures/stackUndoRedo");
const Action = require("../models/Action");

exports.perform = async (req, res) => {
    const { action } = req.body;
    UndoRedo.do(action);
    await Action.create({ action, type: "do" });

    res.json({ message: "Action performed", state: UndoRedo.getState() });
};

exports.undo = async (req, res) => {
    const action = UndoRedo.undo();
    if (action) await Action.create({ action, type: "undo" });

    res.json({ message: "Undo", action, state: UndoRedo.getState() });
};

exports.redo = async (req, res) => {
    const action = UndoRedo.redo();
    if (action) await Action.create({ action, type: "redo" });

    res.json({ message: "Redo", action, state: UndoRedo.getState() });
};
