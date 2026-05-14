export const calculateHealthScore = (data) => {
  let score = 0;

  // BMI
  if (data.bmi >= 18.5 && data.bmi <= 24.9) score += 20;

  // Sleep
  if (data.sleepHours >= 7 && data.sleepHours <= 8) score += 15;

  // Steps
  if (data.steps >= 6000) score += 15;

  // Heart Rate
  if (data.heartRate >= 60 && data.heartRate <= 100) score += 15;

  // Blood Pressure
  if (
    data.bloodPressure.systolic < 130 &&
    data.bloodPressure.diastolic < 85
  )
    score += 20;

  // Water
  if (data.waterIntake >= 2) score += 10;

  // Stress
  if (data.stressLevel <= 5) score += 5;

  return score;
};