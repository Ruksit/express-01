import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import apiRoutes from "./api/members.js";
import { connectMongo } from "./config/mongo.js";

const app = express();

dotenv.config();

const corsOptions = {
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
  ],
};

app.use(cors(corsOptions));

app.use(express.json());

app.use("/", apiRoutes);

app.use((req, res, next) => {
  const error = new Error("Not Found...");
  error.status = 404;
  next(error);
});

// Centralized error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// Set up PORT
const PORT = 3001;

(async () => {
  try {
    await connectMongo();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} ✅ 🙌`);
    });
  } catch (err) {
    console.error("❌ Startup error", err);
    process.exit(1);
  }
})();
