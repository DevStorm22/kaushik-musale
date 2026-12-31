import projects from "../models/projectModel.js";
import contacts from "../models/contactModel.js";
import achievements from "../models/achievementModel.js";

const getDashboardStatistics = async (req, res) => {
    try {
        const [totalProjects, totalAchievments, newMessages] = await Promise.all([
            projects.countDocuments({ status: "Published" }),
            contacts.countDocuments({ isRead: false }),
            achievements.countDocuments({ status: "Published" }),
        ]);
        res.status(200).json({ data: { totalVisitors: null, totalProjects, totalAchievments, newMessages } })
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export { getDashboardStatistics };