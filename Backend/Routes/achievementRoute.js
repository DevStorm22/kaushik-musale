import express from 'express';
import { getAllAchievements, getAchievements, postAchievements, putAchievements, patchAchievements, deleteAchievements } from "../Controllers/achievementController.js";

const router = express.Router();

router.get("/", getAllAchievements);

router.get("/:id", getAchievements);

router.post("/", postAchievements);

router.put("/:id", putAchievements);

router.patch("/:id", patchAchievements);

router.delete("/:id", deleteAchievements);

export default router;