import contactSchema from './../models/contactModel';

const getAllContacts = async (req, res) => {
    try {
        const allContacts = await contactSchema.find();
        res.status(200).json({ data: allContacts });
    } catch (error) {
        res.status(500).json({ message: "Error fetching health checks" });
    }
}

export {getAllContacts}