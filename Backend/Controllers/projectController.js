import projects from "../models/projectModel.js";

const getAllProject = async (req, res) => {
    try {
        const allProjects = await projects.find();
        res.status(200).json({ data: allProjects });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getProject = async (req, res) => {
    try {
        const projectId = req.param.id;
        const project = await projects.findById(projectId);
        if (!project) {
            res.status(404).json({ message: "Project not found" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const postProject = async (req, res) => {
    try {
        const { title, slug, category, shortDescription, description, thumbnail, thumbnailPublicId, media, technologies, projectURL, githubURL, status, featured } = req.body;
        const newProject = new projects(
            {
                title,
                slug,
                category,
                shortDescription,
                description,
                thumbnail,
                thumbnailPublicId,
                media,
                technologies,
                projectURL,
                githubURL,
                status,
                featured,
            }
        );
        await newProject.save();
        res.status(201).json({ message: "Project added successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const putProject = async (req, res) => {
    try {
        const { title, slug, category, shortDescription, description, thumbnail, thumbnailPublicId, media, technologies, projectURL, githubURL, status, featured } = req.body;
        const updateProject = await projects.findByIdAndUpdate(req.param.id, { title, slug, category, shortDescription, description, thumbnail, thumbnailPublicId, media, technologies, projectURL, githubURL, status, featured }, { new: true },);
        await updateProject.save();
        res.status(200).json({ data: updateProject });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const patchProject = async (req, res) => {
    try {
        const { title, slug, category, shortDescription, description, thumbnail, thumbnailPublicId, media, technologies, projectURL, githubURL, status, featured } = req.body;
        const updateProject = await projects.findByIdAndUpdate(req.param.id, { title, slug, category, shortDescription, description, thumbnail, thumbnailPublicId, media, technologies, projectURL, githubURL, status, featured }, { new: true },);
        await updateProject.save();
        res.status(200).json({ data: updateProject });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteProject = async (req, res) => {
    try {
        await projects.findOneAndDelete(req.para.id);
        res.status(200).json({ message: "Project deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export { getAllProject, getProject, postProject, putProject, patchProject, deleteProject };