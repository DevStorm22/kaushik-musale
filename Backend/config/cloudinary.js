import cloudinary from "cloudinary";

const connectCloudinary = async () => {
    try {
        const cloudinaryConnection = await cloudinary.v2.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            cloudinary_api_key: process.env.CLOUDINARY_API_KEY,
            cloudinary_api_secret: process.env.CLOUDINARY_API_SECRET,
        });
        console.log(`Cloudinary connected: ${cloudinaryConnection}`);
        
    } catch (error) {
        console.error(`Error connecting to Cloudinary: ${error.message}`)
    }
}

export default connectCloudinary;