import express from "express";
import { deleteHealth, getAllHealth, getHealth, patchHealth, postHealth, putHealth } from "../Controllers/healthCheckController.js";

const router = express.Router();

router.get("/", getAllHealth);

router.get("/:id", getHealth);

router.post("/", postHealth);

router.put("/:id", putHealth);

router.patch("/:id", patchHealth);

router.delete("/:id", deleteHealth);

export default router;