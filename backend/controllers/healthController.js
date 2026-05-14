import HealthLog from "../models/HealthLog.js";
import { calculateHealthScore } from "../utils/healthScore.js";

// CREATE LOG
export const createHealthLog = async (req, res) => {
  try {
    const userId = req.user.id;

    const {
      height,
      weight,
      bloodPressure,
      heartRate,
      spo2,
      sleepHours,
      steps,
      waterIntake,
      stressLevel,
    } = req.body;

    // Calculate BMI
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);

    // Check if log already exists today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingLog = await HealthLog.findOne({
      user: userId,
      createdAt: { $gte: today },
    });

    if (existingLog) {
      return res.status(400).json({
        message: "You have already logged health data today.",
      });
    }

    const score = calculateHealthScore({
      bmi,
      sleepHours,
      steps,
      heartRate,
      bloodPressure,
      waterIntake,
      stressLevel,
    });

    const newLog = await HealthLog.create({
      user: userId,
      height,
      weight,
      bmi,
      bloodPressure,
      heartRate,
      spo2,
      sleepHours,
      steps,
      waterIntake,
      stressLevel,
      healthScore: score,
    });

    res.status(201).json(newLog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL LOGS
export const getHealthLogs = async (req, res) => {
  try {
    const logs = await HealthLog.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE LOG
export const deleteHealthLog = async (req, res) => {
  try {
    const log = await HealthLog.findById(req.params.id);

    if (!log || log.user.toString() !== req.user.id) {
      return res.status(404).json({ message: "Log not found" });
    }

    await log.deleteOne();

    res.json({ message: "Log deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};