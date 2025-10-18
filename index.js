import express from "express";
import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "./config/db.js";
import cors from "cors";
import postsRoutes from "./routes/posts.js";
import categoriesRoutes from "./routes/categories.js";
import authRoutes from "./routes/auth.js";
import commentsRoutes from "./routes/comments.js";
import adminRoutes from './routes/admin.js';
import path from "path";
import { errorHandler } from "./middleware/errorHandler.js";
import fs from "fs";

const app = express();
app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_ORIGIN || true }));
app.use("/uploads", express.static(path.resolve("uploads")));

// ensure uploads folder exists
if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");

app.use("/api/posts", postsRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/comments", commentsRoutes);
app.use('/api/admin', adminRoutes);

// global error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
await connectDB(process.env.MONGO_URI || "mongodb://localhost:27017/mern_blog");
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
