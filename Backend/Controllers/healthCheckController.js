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
        let uploadedImage, imageURL = null, imagePublicID = null
        const { title, content } = req.body
        
        if (req.file) {
            uploadedImage = await uploadFileToCloudinary(req.file.buffer)
            imageURL = uploadedImage.secure_url;
            imagePublicID = uploadedImage.public_id;
        }
        
        const newHealth = new healthCheck({
            title,
            content,
            imageURL,
            imagePublicID
        });

        await newHealth.save()
        res.status(201).json({ message: "Health added" })
    } catch (error) {
        if (uploadedImage?.public_id) {
            try {
                await delelteFileFromCloudinary(uploadedImage.public_id);
            } catch (cleanupError) {
                console.error("Image cleanup failed:", cleanupError.message);
            }
        }
        res.status(500).json({ message: "Error adding health check" })
    }
}

const putHealth = async (req, res) => {
    try {
        let uploadedImage
        const { title, content } = req.body
        const oldPublicId = healthData.imagePublicId;
        if (req.file) {
            uploadedImage = await uploadFileToCloudinary(req.file.buffer);
            healthData.imageUrl = uploadedImage.secure_url;
            healthData.imagePublicId = uploadedImage.public_id;
        } else {
            healthData.imageUrl = null;
            healthData.imagePublicId = null;
        }
        healthData.title = title;
        healthData.content = content;
        const updatedHealth = await healthCheck.findByIdAndUpdate(req.params.id, { title, content, imageURL, imagePublicID }, { new: true })
        await healthData.save();
        if (oldPublicId) {
            try {
                await delelteFileFromCloudinary(oldPublicId);
            } catch (cleanupError) {
                console.error("Old image cleanup failed:", cleanupError.message);
            }
        }
        res.status(200).json({ data: updatedHealth })
    } catch (error) {
        res.status(500).json({ message: "Error updating health check" })
    }
}

const patchHealth = async (req, res) => {
    try {
        let uploadedImage
        const oldPublicId = healthData.imagePublicId;
        const updatedHealth = await healthCheck.findByIdAndUpdate(req.params.id, req.body, { new: true })

        if (req.file) {
            uploadedImage = await uploadToCloudinary(req.file.buffer);

            healthData.imageUrl = uploadedImage.secure_url;
            healthData.imagePublicId = uploadedImage.public_id;
        }

        await healthData.save();

        if (uploadedImage && oldPublicId) {
            try {
                await deleteFromCloudinary(oldPublicId);
            } catch (cleanupError) {
                console.error("Old image cleanup failed:", cleanupError.message);
            }
        }

        res.status(200).json({ data: updatedHealth })
    } catch (error) {
        res.status(500).json({ message: "Error updating health check" })
    }
};

const deleteHealth = async (req, res) => {
    try {
        const publicId = healthData.imagePublicId;

        await healthCheck.findByIdAndDelete(req.params.id);

        if (publicId) {
            try {
                await delelteFileFromCloudinary(publicId);
            } catch (cleanupError) {
                console.error("Cloudinary deletion failed:", cleanupError.message);

                return res.status(200).json({
                    message: "Record deleted, but image cleanup failed",
                    warning: cleanupError.message,
                });
            }
        }

        res.status(200).json({ message: "Health check deleted" })
    } catch (error) {
        res.status(500).json({ message: "Error deleting health check" })
    }
}

const uploadFileToCloudinary = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: "uploads",
                resource_type: "image",
            },
            (error, result) => {
                if (error) {
                    reject(error)
                } else {
                    resolve(result)
                }
            }
        );
        uploadStream.end(fileBuffer);
    });
}

const delelteFileFromCloudinary = async (imagePublicID) => {
    if (!imagePublicID) return
    return await cloudinary.uploader.destroy(imagePublicID);
};

export { getAllHealth, getHealth, postHealth, putHealth, patchHealth, deleteHealth };