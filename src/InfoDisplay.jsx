import React from 'react';

// Physics: Angular momentum (L) = I * ω, where I is moment of inertia, ω is angular velocity.
// Friction causes ω to decrease over time, reducing stability. Tilt angle affects precession.

export default function InfoDisplay({ angularVelocity, tiltAngle, friction }) {
  return (
    <div className="info-display">
      <h3>Gyro Physics Info</h3>
      <div>Angular Velocity: {angularVelocity.toFixed(2)} rad/s</div>
      <div>Tilt Angle: {tiltAngle.toFixed(1)}°</div>
      <div>Friction: {friction.toFixed(2)}</div>
      <div style={{fontSize: '0.9em', marginTop: '8px'}}>
        <strong>Physics:</strong> Angular momentum resists changes to the axis. Friction slows the spin, reducing stability. Tilt angle affects precession and visible motion.
      </div>
    </div>
  );
}
