import express from "express";
import {
  getRiskAnalysis,
  predictHeart,
  predictDiabetes,
  predictHypertension,
  predictObesity,
  getRiskHistory
} from "../controllers/aiController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/risk-analysis", protect, getRiskAnalysis);

router.post("/demo/heart", predictHeart);
router.post("/heart", protect, predictHeart);
router.post("/diabetes", protect, predictDiabetes);
router.post("/hypertension", protect, predictHypertension);
router.post("/obesity", protect, predictObesity);

router.get("/history", protect, getRiskHistory);

export default router;