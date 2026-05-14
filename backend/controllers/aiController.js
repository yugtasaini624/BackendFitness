import axios from "axios";
import RiskHistory from "../models/RiskHistory.js";

const AI_BASE_URL = "https://fitnessai-2.onrender.com"; // FastAPI backend

// Helper to forward request to AI backend
const callAIBackend = async (endpoint, data) => {
  const response = await axios.post(`${AI_BASE_URL}${endpoint}`, data);
  return response.data;
};

// ================= HEART =================
export const predictHeart = async (req, res) => {
  try {
    const aiResult = await callAIBackend("/predict/heart", req.body);

    const riskData = {
      type: "Heart",
      riskScore: aiResult.percent,
      riskLevel: aiResult.level,
      explanations: aiResult.explanations,
      recommendations: aiResult.recommendations,
    };

    if (req.user) {
      await RiskHistory.create({ user: req.user.id, ...riskData });
    }

    return res.status(200).json({ success: true, data: riskData });
  } catch (error) {
    console.error("Heart AI Error:", error.message);
    return res.status(500).json({ success: false, message: "Heart prediction failed", msg: error.message });
  }
};

// ================= DIABETES =================
export const predictDiabetes = async (req, res) => {
  try {
    const aiResult = await callAIBackend("/predict/diabetes", req.body);

    const riskData = {
      type: "Diabetes",
      riskScore: aiResult.percent,
      riskLevel: aiResult.level,
      explanations: aiResult.explanations,
      recommendations: aiResult.recommendations,
    };

    await RiskHistory.create({ user: req.user.id, ...riskData });

    return res.status(200).json({ success: true, data: riskData });
  } catch (error) {
    console.error("Diabetes AI Error:", error.message);
    return res.status(500).json({ success: false, message: "Diabetes prediction failed" });
  }
};

// ================= HYPERTENSION =================
export const predictHypertension = async (req, res) => {
  try {
    const aiResult = await callAIBackend("/predict/hypertension", req.body);

    const riskData = {
      type: "Hypertension",
      riskScore: null, // no % available
      riskLevel: aiResult.stage,
      explanations: aiResult.explanations,
      recommendations: aiResult.recommendations,
    };

    await RiskHistory.create({ user: req.user.id, ...riskData });

    return res.status(200).json({ success: true, data: riskData });
  } catch (error) {
    console.error("Hypertension AI Error:", error.message);
    return res.status(500).json({ success: false, message: "Hypertension prediction failed" });
  }
};

// ================= OBESITY =================
export const predictObesity = async (req, res) => {
  try {
    const aiResult = await callAIBackend("/predict/obesity", req.body);

    const riskData = {
      type: "Obesity",
      riskScore: null, // no %
      riskLevel: aiResult.category,
      explanations: aiResult.explanations,
      recommendations: aiResult.recommendations,
    };

    await RiskHistory.create({ user: req.user.id, ...riskData });

    return res.status(200).json({ success: true, data: riskData });
  } catch (error) {
    console.error("Obesity AI Error:", error.message);
    return res.status(500).json({ success: false, message: "Obesity prediction failed" });
  }
};

// ================= FULL RISK ANALYSIS =================
export const getRiskAnalysis = async (req, res) => {
  try {
    const aiResult = await callAIBackend("/risk-analysis", req.body);

    // Construct each risk type in the same structure
    const risks = [
      {
        type: "Heart",
        riskScore: aiResult.summary.heart.percent,
        riskLevel: aiResult.summary.heart.level,
        explanations: aiResult.explanations.heart,
        recommendations: aiResult.recommendations.filter(r =>
          r.includes("cardio") || r.includes("fat")
        ),
      },
      {
        type: "Diabetes",
        riskScore: aiResult.summary.diabetes.percent,
        riskLevel: aiResult.summary.diabetes.level,
        explanations: aiResult.explanations.diabetes,
        recommendations: aiResult.recommendations.filter(r =>
          r.includes("sugar") || r.includes("fiber")
        ),
      },
      {
        type: "Hypertension",
        riskScore: null,
        riskLevel: aiResult.summary.hypertension.stage,
        explanations: aiResult.explanations.hypertension,
        recommendations: aiResult.recommendations.filter(r =>
          r.includes("sodium") || r.includes("stress")
        ),
      },
      {
        type: "Obesity",
        riskScore: null,
        riskLevel: aiResult.summary.obesity.category,
        explanations: aiResult.explanations.obesity,
        recommendations: aiResult.recommendations.filter(r =>
          r.includes("calorie") || r.includes("activity")
        ),
      },
    ];

    // Save full risk history
    await RiskHistory.create({
      user: req.user.id,
      type: "full",
      healthScore: aiResult.health_score,
      risks,
    });

    return res.status(200).json({
      success: true,
      data: {
        healthScore: aiResult.health_score,
        risks,
      },
    });
  } catch (error) {
    console.error("AI Master Error:", error.message);
    return res.status(500).json({ success: false, message: "AI Master analysis failed" });
  }
};

// ================= HISTORY =================
export const getRiskHistory = async (req, res) => {
  try {
    const history = await RiskHistory.find({ user: req.user.id }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: history });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to fetch history" });
  }
};
