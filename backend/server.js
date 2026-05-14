import dotenv from "dotenv";
import express from "express";
import cors from "cors";

import connect_db from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import healthRoutes from "./routes/healthRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

dotenv.config();

const port_no = process.env.PORT_NO || 5000;

const app = express();

app.use(express.json());

app.use(cors({
  origin: "*"
}));

connect_db();

app.use("/api/auth", authRoutes);
app.use("/api/health", healthRoutes);
app.use("/api/ai", aiRoutes);

// Test Route
app.get("/api", (req, res) => {
  res.send(`Backend is running on port ${port_no}`);
});

app.listen(port_no, () => {
  console.log(`Backend is running on port no ${port_no}.`);
});
