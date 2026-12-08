import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectMongo from "./config/mongoDB.js";
import healthCheckRoute from "./routes/healthCheckRoute.js";
import connectCloudinary from "./config/cloudinary.js"

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/health", healthCheckRoute);

app.get("/", (req, res) => {
  res.status(200).send("API is Running...");
})

connectMongo();
connectCloudinary();

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});