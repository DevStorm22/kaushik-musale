import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
        },
        subject: {
            type: String,
            required: true,
        },
        message: {
            type: String,
            required: true,
        },
        status: {
            type: String,
            required: true,
        },
        isRead: {
            type: Boolean,
            required: true,
        },
        repliedAt: {
            type: Date,
        },
        repliedMessage: {
            type: String,
        },
    }, { timestamps: true }
)

const contacts = mongoose.model("Contact", contactSchema);

export default contacts;