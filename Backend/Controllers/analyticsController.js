import visitors from "../models/visitorModel.js";

const getAnalytics = async (req, res) => {
    try {
        const now = new Date();
        const istOffset = 5.5 * 60 * 60 * 1000;
        const istTime = new Date(now.getTime() + istOffset);
        const startOfToday = new Date(Date.UTC(istTime.getUTCFullYear(), istTime.getUTCMonth(), istTime.getUTCDate()) - istOffset);
        const [totalVisitors, uniqueVisitors, todaysVisitors, totalPageViews] = await Promise.all([
            visitors.distinct("visitorId"),
            visitors.distinct("sessionId"),
            visitors.distinct("visitorId",
                { createdAt: { $gte: startOfToday } }
            ), visitors.countDocuments()]);
        return res.status(200).json({message: "Analytics fetched successfully.",
            data: {
                totalVisitors: totalVisitors.length,
                uniqueVisitors: uniqueVisitors.length,
                todaysVisitors: todaysVisitors.length,
                totalPageViews,
            }
        });
    } catch (error) {
        console.error("Analytics error:", error);
        return res.status(500).json({ message: "Error fetching website analytics." });
    }
}

export { getAnalytics };