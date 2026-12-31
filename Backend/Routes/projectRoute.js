import express from "express";
import { getAllProject, getProject, postProject, putProject, patchProject, deleteProject } from "../Controllers/projectController.js";

const router = express.Router();

router.get("/", getAllProject);

router.get("/:id", getProject);

router.post("/", postProject);

router.put("/:id", putProject);

router.patch("/:id", patchProject);

router.delete(":/id", deleteProject);

export default router;