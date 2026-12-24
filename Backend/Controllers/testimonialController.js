import testimonial from "../models/testimonialModel.js";
import cloudinary from "cloudinary";
import { Readable } from "stream";

const getAllTestimonials = async (req, res) => {
    try {
        const testimonials = await testimonial.find();
        res.status(200).json({
            message: "Testimonials fetched successfully",
            data: testimonials,
        });
    } catch (error) {
        console.error("Get All Testimonials Error:", error);
        res.status(500).json({
            message: "Error fetching testimonials",
        });
    }
};

const getTestimonial = async (req, res) => {
    try {
        const { id } = req.params;
        const testimonialData = await testimonial.findById(id);
        if (!testimonialData) {
            return res.status(404).json({
                message: "Testimonial not found",
            });
        }
        res.status(200).json({
            message: "Testimonial fetched successfully",
            data: testimonialData,
        });
    } catch (error) {
        console.error("Get Testimonial Error:", error);
        res.status(500).json({
            message: "Error fetching testimonial",
        });
    }
};

const postTestimonial = async (req, res) => {
    try {
        const {
            name,
            email,
            organization,
            designation,
            message,
        } = req.body;
        let photo = "";
        let photoPublicId = "";
        console.log("Request file received:", Boolean(req.file));
        if (req.file) {
            console.log("File details:", {
                originalname: req.file.originalname,
                mimetype: req.file.mimetype,
                size: req.file.size,
                bufferAvailable: Boolean(req.file.buffer),
            });
        }
        if (req.file) {
            const uploadResult = await new Promise((resolve, reject) => {
                const uploadStream = cloudinary.v2.uploader.upload_stream(
                    { folder: "testimonials" },
                    (error, result) => {
                        if (error) {
                            console.error("Cloudinary Upload Error:", error);
                            console.error("Error properties:", Object.keys(error));
                            console.error("HTTP Status:", error.http_code);
                            console.error("Error message:", error.message);
                        
                            reject(error);
                        } else {
                            resolve(result);
                        }
                    }
                );
                Readable.from(req.file.buffer).pipe(uploadStream);
            });
            photo = uploadResult.secure_url;
            photoPublicId = uploadResult.public_id;
        }
        const newTestimonial = new testimonial({
            name,
            email,
            organization,
            designation,
            message,
            photo,
            photoPublicId,
        });
        await newTestimonial.save();
        res.status(201).json({
            message: "Testimonial submitted successfully!",
            data: newTestimonial,
        });
    } catch (error) {
        console.error("Testimonial Error:", error);
        res.status(500).json({
            message: "Error submitting testimonial",
        });
    }
};

const deleteTestimonial = async (req, res) => {
    try {
        const { id } = req.params;
        const testimonialData = await testimonial.findByIdAndDelete(id);
        if (!testimonialData) {
            return res.status(404).json({
                message: "Testimonial not found",
            });
        }
        if (testimonialData.photoPublicId) {
            await cloudinary.v2.uploader.destroy(
                testimonialData.photoPublicId
            );
        }
        res.status(200).json({
            message: "Testimonial deleted successfully",
            data: testimonialData,
        });
    } catch (error) {
        console.error("Delete Testimonial Error:", error);
        res.status(500).json({
            message: "Error deleting testimonial",
        });
    }
};

export { getAllTestimonials, getTestimonial, postTestimonial, deleteTestimonial };