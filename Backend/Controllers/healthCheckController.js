import healthCheck from "../models/healthCheckModel.js";

const getAllHealth = async (req, res) => {
    try {
        const allHealthChecks = await healthCheck.find();
        res.status(200).json({ data: allHealthChecks });
    } catch (error) {
        res.status(500).json({ message: "Error fetching health checks" });
    }
};

const getHealth = async (req, res) => {
    try {
        const health = await healthCheck.findById(req.params.id);
        if (!health) {
            return res.status(404).json({ message: "Health check not found" });
        }
        res.status(200).json({ data: health });
    } catch (error) {
        res.status(500).json({ message: "Error fetching health check" });
    }
};

const postHealth = async (req, res) => {
    try {
        const { title, content } = req.body
        const newHealth = new healthCheck({
            title,
            content,
        });

        await newHealth.save()
        res.status(201).json({ message: "Health added" })
    } catch (error) {
        res.status(500).json({ message: "Error adding health check", error: error.message })
    }
}

const putHealth = async (req, res) => {
    try {
        const { title, content } = req.body
        const updatedHealth = await healthCheck.findByIdAndUpdate(req.params.id, { title, content, }, { new: true })
        await updatedHealth.save();
        res.status(200).json({ data: updatedHealth })
    } catch (error) {
        res.status(500).json({ message: "Error updating health check", error: error.message })
    }
}

const patchHealth = async (req, res) => {
    try {
        const updatedHealth = await healthCheck.findByIdAndUpdate(req.params.id, req.body, { new: true })
        await updatedHealth.save();

        res.status(200).json({ data: updatedHealth })
    } catch (error) {
        res.status(500).json({ message: "Error updating health check" })
    }
};

const deleteHealth = async (req, res) => {
    try {
        await healthCheck.findByIdAndDelete(req.params.id);

        res.status(200).json({ message: "Health check deleted" })
    } catch (error) {
        res.status(500).json({ message: "Error deleting health check" })
    }
}

export { getAllHealth, getHealth, postHealth, putHealth, patchHealth, deleteHealth };