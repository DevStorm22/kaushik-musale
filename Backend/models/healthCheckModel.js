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
    }, { timestamps: true }
);

const healthCheck = mongoose.model("HealthCheck", healthCheckSchema);

export default healthCheck;