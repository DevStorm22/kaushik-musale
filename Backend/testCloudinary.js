
import dotenv from "dotenv";
import cloudinary from "cloudinary";
import { Readable } from "stream";

dotenv.config();

cloudinary.v2.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const testStreamUpload = async () => {
    try {
        // Download a sample image
        const response = await fetch(
            "https://res.cloudinary.com/demo/image/upload/sample.jpg"
        );

        if (!response.ok) {
            throw new Error(`Image download failed: ${response.status}`);
        }

        const buffer = Buffer.from(await response.arrayBuffer());

        // Test the same upload_stream method used by your controller
        const result = await new Promise((resolve, reject) => {
            const uploadStream = cloudinary.v2.uploader.upload_stream(
                { folder: "testimonials" },
                (error, result) => {
                    if (error) {
                        console.error("Stream Upload Error Details:", error);
                        reject(error);
                    } else {
                        resolve(result);
                    }
                }
            );

            Readable.from(buffer).pipe(uploadStream);
        });

        console.log("Stream Upload Successful!");
        console.log("Secure URL:", result.secure_url);
        console.log("Public ID:", result.public_id);

    } catch (error) {
        console.error("Stream Test Failed:", error);
    }
};

testStreamUpload();
