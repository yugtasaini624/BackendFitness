import express from "express";

import {
  createHealthLog,
  getHealthLogs,
  deleteHealthLog,
} from "../controllers/healthController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createHealthLog);
router.get("/", protect, getHealthLogs);
router.delete("/:id", protect, deleteHealthLog);

export default router;