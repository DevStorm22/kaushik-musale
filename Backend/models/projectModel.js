import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            require: true,
            unique: true,
        },
        slug: {
            type: String,
            require: true,
            unique: true,
        },
        category: {
            type: String,
            require: true,
        },
        shortDescription: {
            type: String,
            require: true,
            unique: true,
        },
        description: {
            type: String,
            require: true,
            unique: true,
        },
        thumbnail: {
            type: String,
            require: true,
            unique: true,
        },
        thumbnailPublicId: {
            type: String,
            require: true,
            unique: true,
        },
        media: {
            type: Array,
            require: true,
            unique: true,
        },
        technologies: {
            type: Array,
            require: true,
        },
        projectURL: {
            type: String,
        },
        githubURL: {
            type: String,
        }, 
        status: {
            type: String,
            require: true,
        },
        featured: {
            type: Boolean,
            require: true,
        },
    }, {
        timestamps: true,
    },
);

const projects = mongoose.model("Projects", projectSchema);

export default projects;