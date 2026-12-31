import express from "express";
import { getDashboardStatistics } from "../Controllers/dashboardController.js";

const router = express.Router();

router.get("/", getDashboardStatistics);

export default router;