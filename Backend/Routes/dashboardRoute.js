import express from "express";
import { getDashboardStatistics } from "../Controllers/dashboardController.js";
import { getAnalytics, getTrafficAnalytics } from "../Controllers/analyticsController.js";

const router = express.Router();

router.get("/", getDashboardStatistics);
router.get("/analytics", getAnalytics);
router.get("/analytics/traffic", getTrafficAnalytics);
export default router;