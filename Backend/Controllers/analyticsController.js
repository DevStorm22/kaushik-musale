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


const getTrafficAnalytics = async (req, res) => {
    try {
        const { range = "today" } = req.query;

        if (!["today", "7", "30", "thisyear"].includes(range)) {
            return res.status(400).json({
                message: "Invalid date range."
            });
        }

        const now = new Date();
        const istOffset = 5.5 * 60 * 60 * 1000;
        const istNow = new Date(now.getTime() + istOffset);

        const year = istNow.getUTCFullYear();
        const month = istNow.getUTCMonth();
        const day = istNow.getUTCDate();

        let startOfRange;

        if (range === "year") {
            startOfRange = new Date(
                Date.UTC(year, 0, 1) - istOffset
            );
        } else {
            const days = Number(range);

            startOfRange = new Date(
                Date.UTC(year, month, day - days + 1) - istOffset
            );
        }

        const endOfRange = new Date(
            Date.UTC(year, month, day + 1) - istOffset
        );

        const traffic = await visitors.aggregate([
            {
                $match: {
                    createdAt: {
                        $gte: startOfRange,
                        $lt: endOfRange
                    }
                }
            },
            {
                $group: {
                    _id: {
                        $dateToString: {
                            format: "%Y-%m-%d",
                            date: "$createdAt",
                            timezone: "Asia/Kolkata"
                        }
                    },
                    sessions: { $addToSet: "$sessionId" },
                    visitors: { $addToSet: "$visitorId" },
                    pageViews: { $sum: 1 }
                }
            },
            {
                $project: {
                    _id: 0,
                    date: "$_id",
                    visits: { $size: "$sessions" },
                    uniqueVisitors: { $size: "$visitors" },
                    pageViews: 1
                }
            },
            {
                $sort: { date: 1 }
            }
        ]);

        return res.status(200).json({
            message: "Traffic analytics fetched successfully.",
            data: {
                dateRange: range,
                traffic
            }
        });

    } catch (error) {
        console.error("Traffic analytics error:", error);

        return res.status(500).json({
            message: "Error fetching traffic analytics."
        });
    }
};

export { getAnalytics, getTrafficAnalytics };