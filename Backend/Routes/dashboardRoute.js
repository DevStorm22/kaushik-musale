import express from "express";
import { getDashboardStatistics } from "../Controllers/dashboardController.js";
import { getAnalytics } from "../Controllers/analyticsController.js";

const router = express.Router();

router.get("/", getDashboardStatistics);
router.get("/analytics", getAnalytics);

export default router;