import React from 'react';

export default function Controls({ spinSpeed, setSpinSpeed, tiltAngle, setTiltAngle, friction, setFriction }) {
  return (
    <div className="controls">
      <label>
        Spin Speed: {spinSpeed} rad/s
        <input type="range" min="0" max="50" step="0.1" value={spinSpeed} onChange={e => setSpinSpeed(Number(e.target.value))} />
      </label>
      <label>
        Tilt Angle: {tiltAngle}°
        <input type="range" min="0" max="90" step="1" value={tiltAngle} onChange={e => setTiltAngle(Number(e.target.value))} />
      </label>
      <label>
        Friction: {friction}
        <input type="range" min="0" max="1" step="0.01" value={friction} onChange={e => setFriction(Number(e.target.value))} />
      </label>
    </div>
  );
}
