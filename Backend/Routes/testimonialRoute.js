import express from "express";
import { deleteTestimonial, getAllTestimonials, getTestimonial, postTestimonial } from "../Controllers/testimonialController.js";
import upload from "../middlewares/multer.js";

const router = express.Router();

router.get("/", getAllTestimonials);
router.get("/:id", getTestimonial);
router.post("/", upload.single("myFile"), postTestimonial);
router.delete("/:id", deleteTestimonial);

export default router;