// gyroAnomalyAI.js
// Simple anomaly detection for gyro behavior
// Flags unusual changes in angular velocity, tilt, or friction

export function detectGyroAnomaly({ prev, current }) {
  // Thresholds for anomaly detection (can be tuned)
  const velocityChange = Math.abs(current.angularVelocity - prev.angularVelocity);
  const tiltChange = Math.abs(current.tiltAngle - prev.tiltAngle);
  const frictionChange = Math.abs(current.friction - prev.friction);

  // Example: flag if any parameter changes too rapidly
  if (velocityChange > 20) {
    return 'Unusual spike/drop in angular velocity detected.';
  }
  if (tiltChange > 30) {
    return 'Sudden tilt angle change detected.';
  }
  if (frictionChange > 0.3) {
    return 'Friction changed abruptly.';
  }
  return null;
}
