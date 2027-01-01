import express from "express";
import { postVisitor } from "../Controllers/visitorController.js";

const router = express.Router();

router.post("/", postVisitor);

export default router;