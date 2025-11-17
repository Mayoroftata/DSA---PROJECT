const Contacts = require("../datastructures/contactsMap");
const Contact = require("../models/Contact");

exports.addContact = async (req, res) => {
    const { name, phone } = req.body;

    Contacts.add(name, phone);
    const contact = await Contact.findOneAndUpdate(
    { name },
    { name, phone },
    { upsert: true, new: true }
    );

    res.json({ message: "Contact added", contact });
};

exports.getContact = async (req, res) => {
    const { name } = req.params;
    const contact = await Contact.findOne({ name });
    res.json({ contact });
};

exports.updateContact = async (req, res) => {
    const { name } = req.params;
    const { phone } = req.body;

    Contacts.update(name, phone);
    const updated = await Contact.findOneAndUpdate(
    { name },
    { phone },
    { new: true }
    );

    res.json({ message: "Contact updated", updated });
};

exports.deleteContact = async (req, res) => {
    const { name } = req.params;

    Contacts.delete(name);
    await Contact.deleteOne({ name });

    res.json({ message: "Contact deleted" });
};
