import mongoose from 'mongoose';

const visitorSchema = new mongoose.Schema(
    {
        visitorId: {
            type: String,
            required: true,
            index: true,
        },
        sessionId: {
            type: String,
            required: true,
            index: true,
        },
        pagePath: {
            type: String,
            required: true,
        },
    }, {
        timestamps: true,
    },
);

const visitors = mongoose.model("Visitors", visitorSchema);

export default visitors;