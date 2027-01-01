import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectMongo from "./config/mongoDB.js";
import connectCloudinary from "./config/cloudinary.js";
import healthCheckRoute from "./Routes/healthCheckRoute.js";
import contactRoute from "./Routes/contactRoute.js";
import testimonialRoute from "./Routes/testimonialRoute.js";
import projectRoute from "./Routes/projectRoute.js";
import achievementRoute from "./Routes/achievementRoute.js";
import dashboardRoute from "./Routes/dashboardRoute.js";
import visitorRoute from "./Routes/visitorRoute.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));
app.use(express.json());
app.use("/health", healthCheckRoute);
app.use("/contact", contactRoute);
app.use("/testimonial", testimonialRoute);
app.use("/project", projectRoute);
app.use("/achievement", achievementRoute);
app.use("/admin/dashboard/statistics", dashboardRoute);
app.use("/visitor", visitorRoute);

app.get("/", (req, res) => {
  res.status(200).send("API is Running...");
})

connectMongo();
connectCloudinary();

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
  console.log("Cloudinary API Key Loaded:", Boolean(process.env.CLOUDINARY_API_KEY));
});