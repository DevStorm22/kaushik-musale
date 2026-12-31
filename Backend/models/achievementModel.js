import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            unique: true,
        },
        slug: {
            type: String,
            required: true,
            unique: true,
        },
        category: {
            type: String,
            required: true,
        },
        organization: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
            unique: true,
        },
        image: {
            type: String,
            required: true,
        },
        imagePublicId: {
            type: String,
            required: true,
        },
        skills: {
            type: Array,
            required: true,
        },
        status: {
            type: String,
            required: true,
        },
    }, {
        timestamps: true,
    },
);

const achievements = new mongoose.model("Achievements", achievementSchema);
export default achievements;