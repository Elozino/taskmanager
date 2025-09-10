import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import { connectDB } from "./config/db";
import authRoute from "./routes/auth.route";
import userRoute from "./routes/user.route";
import taskRoute from "./routes/task.route";
import reportRoute from "./routes/report.route";
import path from "path";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", " Authorization"],
  })
);

// middlewares
app.use(express.json());

// connect to db
connectDB();

// routes
app.get("/health", (_, res) => {
  res.status(200).json({ message: "Task Manger API" });
});
app.use("/api/auth", authRoute);
app.use("/api/tasks", taskRoute);
app.use("/api/users", userRoute);
app.use("/api/report", reportRoute);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
