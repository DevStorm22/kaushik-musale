import mongoose from "mongoose";

const healthCheckSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            unique: true,
        },
        content: {
            type: String,
            required: true,
        },
        imageURL: {
            type: String,
            default: null,
        },
        imagePublicID: {
            type: String,
            default: null,
        }
    }, { timestamps: true }
);

const healthCheck = mongoose.model("HealthCheck", healthCheckSchema);

export default healthCheck;