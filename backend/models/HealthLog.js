import mongoose from "mongoose";

const healthLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    height: { type: Number, required: true }, // cm
    weight: { type: Number, required: true }, // kg
    bmi: { type: Number },

    bloodPressure: {
      systolic: { type: Number, required: true },
      diastolic: { type: Number, required: true },
    },

    heartRate: { type: Number, required: true },
    spo2: { type: Number },

    sleepHours: { type: Number },
    steps: { type: Number },
    waterIntake: { type: Number }, // liters
    stressLevel: { type: Number }, // 1-10

    healthScore: { type: Number },

    logDate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model("HealthLog", healthLogSchema);