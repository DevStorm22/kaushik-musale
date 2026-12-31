import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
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
        shortDescription: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        thumbnail: {
            type: String,
            required: true,
        },
        thumbnailPublicId: {
            type: String,
            required: true,
        },
        media: {
            type: Array,
            required: true,
        },
        technologies: {
            type: Array,
            required: true,
        },
        projectURL: {
            type: String,
        },
        githubURL: {
            type: String,
        }, 
        status: {
            type: String,
            required: true,
        },
        featured: {
            type: Boolean,
            required: true,
        },
    }, {
        timestamps: true,
    },
);

const projects = mongoose.model("Projects", projectSchema);

export default projects;