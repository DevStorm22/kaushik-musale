import achievements from './../models/achievementModel.js';

const getAllAchievements = async (req, res) => {
    try {
        const allAchievements = await achievements.find();
        res.status(200).json({ data: allAchievements });
    } catch (error) {
        res.staus(500).json({ error: error.message });
    }
};

const getAchievements = async (req, res) => {
    try {
        const achievement = await achievements.findById(req.param.id);
        if (!achievement) {
            return res.status(200).json({ data: achievement });
        }
    } catch (error) {
        res.staus(500).json({ error: error.message });
    }
};

const postAchievements = async (req, res) => {
    try {
        const { title, slug, category, organization, description, image, imagePublicId, skills, status } = req.body;
        const newAchievement = new achievements(
            {
                title,
                slug,
                category,
                organization,
                description,
                image,
                imagePublicId,
                skills,
                status,
            }
        );
        await newAchievement.save();
        res.status(201).json({ message: "Achievement added successfully" });
    } catch (error) {
        res.staus(500).json({ error: error.message });
    }
};

const putAchievements = async (req, res) => {
    try {
        const { title, slug, category, organization, description, image, imagePublicId, skills, status } = req.body;
        const updateAchievement = await achievements.findByIdAndUpdate(req.param.id, { title, slug, category, organization, description, image, imagePublicId, skills, status }, { new: true });
        await updateAchievement.save();
        res.status(200).json({ data: updateAchievement });
    } catch (error) {
        res.staus(500).json({ error: error.message });
    }
};

const patchAchievements = async (req, res) => {
    try {
        const { title, slug, category, organization, description, image, imagePublicId, skills, status } = req.body;
        const updateAchievement = await achievements.findByIdAndUpdate(req.param.id, { title, slug, category, organization, description, image, imagePublicId, skills, status }, { new: true });
        await updateAchievement.save();
        res.status(200).json({ data: updateAchievement });
    } catch (error) {
        res.staus(500).json({ error: error.message });
    }
};

const deleteAchievements = async (req, res) => {
    try {
        await achievements.findByIdAndDelete(req.param.id);  
        res.status(200).json({ message: "Achievement deleted successfully" });
    } catch (error) {
        res.staus(500).json({ error: error.message });
    }
};

export { getAllAchievements, getAchievements, postAchievements, putAchievements, patchAchievements, deleteAchievements };