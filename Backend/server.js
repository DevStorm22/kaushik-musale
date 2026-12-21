import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectMongo from "./config/mongoDB.js";
import healthCheckRoute from "./routes/healthCheckRoute.js";
import contactRoute from "./Routes/contactRoute.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));
app.use(express.json());
app.use("/health", healthCheckRoute);
app.use("/contact", contactRoute);

app.get("/", (req, res) => {
  res.status(200).send("API is Running...");
})

connectMongo();

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});