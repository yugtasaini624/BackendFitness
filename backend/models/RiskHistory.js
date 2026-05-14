import mongoose from "mongoose";

const riskHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    healthScore: Number,

    summary: Object,
    explanations: Object,
    recommendations: [String],

  },
  { timestamps: true }
);

export default mongoose.model("RiskHistory", riskHistorySchema);