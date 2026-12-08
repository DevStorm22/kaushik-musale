import express from "express";
import { deleteHealth, getAllHealth, getHealth, patchHealth, postHealth, putHealth } from "../controllers/healthCheckController.js";
import upload from "../middlewares/multer.js";

const router = express.Router();

router.get("/", getAllHealth);

router.get("/:id", getHealth);

router.post("/", upload.single("image"),  postHealth);

router.put("/:id", upload.single("image"), putHealth);

router.patch("/:id", upload.single("image"), patchHealth);

router.delete("/:id", deleteHealth);

export default router;