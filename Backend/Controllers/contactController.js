import contactSchema from './../models/contactModel.js';

const getAllContacts = async (req, res) => {
    try {
        const allContacts = await contactSchema.find();
        res.status(200).json({ data: allContacts });
    } catch (error) {
        res.status(500).json({ message: "Error fetching health checks" });
    }
}

const getContact = async (req, res) => {
    try {
        const contactData = await contactSchema.findById(req.param.id);
        contactData ? res.status(200).json({ data: contactData }) : res.status(404).json({ message: "Contact not found" });
    } catch (error) {
        res.status(500).json({ message: "Error fetching health checks" });
    }
}

const postContact = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        const newContact = new contactSchema({
            name,
            email,
            subject,
            message,
        });
        await newContact.save();
        res.status(200).json({ data: newContact });
    } catch (error) {
        res.status(500).json({ message: "Error fetching health checks" });
    }
}

const putContact = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        const updateContact = await contactSchema.findByIdAndUpdate(req.param.id, { name, email, subject, message }, { new: true });
        await updateContact.save();
        res.status(200).json({ data: updateContact });
    } catch (error) {
        res.status(500).json({ message: "Error fetching health checks" });
    }
}

const patchContact = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        const updateContact = await contactSchema.findByIdAndUpdate(req.param.id, { name, email, subject, message }, { new: true });
        await updateContact.save();
        res.status(200).json({ data: updateContact });
    } catch (error) {
        res.status(500).json({ message: "Error fetching health checks" });
    }
}

const deleteContact = async (req, res) => {
    try {
        await contactSchema.findByIdAndDelete(req.param.id);
        res.status(200).json({ message: "Contact deleted" });
    } catch (error) {
        res.status(500).json({ message: "Error fetching health checks" });
    }
}

export {getAllContacts, getContact, postContact, putContact, patchContact, deleteContact}