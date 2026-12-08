import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import healthCheckRoute from "./Routes/healthCheckRoute.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/health", healthCheckRoute);

app.get("/", (req, res) => {
  res.status(200).send("API is Running...");
})

connectDB();

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});