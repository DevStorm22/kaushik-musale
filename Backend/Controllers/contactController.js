import contacts from './../models/contactModel.js';

const getAllContacts = async (req, res) => {
    try {
        const allContacts = await contacts.find();
        res.status(200).json({ data: allContacts });
    } catch (error) {
        res.status(500).json({ message: "Error fetching contacts" });
    }
}

const getContact = async (req, res) => {
    try {
        const contactData = await contacts.findById(req.param.id);
        contactData ? res.status(200).json({ data: contactData }) : res.status(404).json({ message: "Contact not found" });
    } catch (error) {
        res.status(500).json({ message: "Error fetching contacts" });
    }
}

const postContact = async (req, res) => {
    try {
        const { name, email, subject, message, status, isRead, repliedAt, repliedMessage } = req.body;
        const newContact = new contacts({
            name,
            email,
            subject,
            message,
            status,
            isRead,
            repliedAt,
            repliedMessage,
        });
        await newContact.save();
        res.status(201).json({ data: newContact });
    } catch (error) {
        res.status(500).json({ message: "Error adding contact" });
    }
}

const putContact = async (req, res) => {
    try {
        const { name, email, subject, message, status, isRead, repliedAt, repliedMessage } = req.body;
        const updateContact = await contacts.findByIdAndUpdate(req.param.id, { name, email, subject, message }, { new: true });
        await updateContact.save();
        res.status(200).json({ data: updateContact });
    } catch (error) {
        res.status(500).json({ message: "Error updating contact" });
    }
}

const patchContact = async (req, res) => {
    try {
        const { name, email, subject, message, status, isRead, repliedAt, repliedMessage } = req.body;
        const updateContact = await contacts.findByIdAndUpdate(req.param.id, { name, email, subject, message, status, isRead, repliedAt, repliedMessage }, { new: true });
        await updateContact.save();
        res.status(200).json({ data: updateContact });
    } catch (error) {
        res.status(500).json({ message: "Error updating contact" });
    }
}

const deleteContact = async (req, res) => {
    try {
        await contacts.findByIdAndDelete(req.param.id);
        res.status(200).json({ message: "Contact deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting contact" });
    }
}

export { getAllContacts, getContact, postContact, putContact, patchContact, deleteContact };