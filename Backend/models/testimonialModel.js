import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true },
        organization: { type: String, required: true },
        designation: { type: String, required: true },
        message: { type: String, required: true },
        photo: { type: String, default: "" },
        photoPublicId: { type: String, default: "" },
    },
    { timestamps: true }
);

const testimonial = mongoose.model("Testimonial", testimonialSchema);

export default testimonial;