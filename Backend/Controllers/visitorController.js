import visitors from '../models/visitorModel.js';

const postVisitor = async (req, res) => {
    try {
        const { eventId, visitorId, sessionId, pagePath, } = req.body;
        if (!eventId || !visitorId || !sessionId || !pagePath) {
            return res.status(400).json({ message: "Missing required fields" });
        }
        if (typeof eventId !== "string" || typeof visitorId !== "string" || typeof sessionId !== "string" || typeof pagePath !== "string") {
            return res.status(400).json({ message: "Invalid data types" });
        }
        if (typeof pagePath !== "string" || !/^\/(?!\/)[a-zA-Z0-9/_-]*$/.test(pagePath)) {
            return res.status(400).json({ message: "Invalid page path" });
        }
        if (pagePath.startsWith("/kaushik-musale") || pagePath.startsWith("/kaushik-musale/")) {
            return res.status(200).json({ message: "Admin page views are not tracked" });
        }
        if (eventId.length > 100 || visitorId.length > 100 || sessionId.length > 100 || pagePath.length > 500) {
            return res.status(400).json({ message: "Tracking data exceeds allowed limits." });
        }

        const visitor = new visitors({ eventId, visitorId, sessionId, pagePath, });
        await visitor.save();
        return res.status(201).json({ message: "New visitor recorded" });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(200).json({ message: "Visitor already recorded" });
        }
        console.error('Error tracking visitor:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
};

export { postVisitor };