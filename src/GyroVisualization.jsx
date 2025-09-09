import React, { useRef, useEffect } from 'react';

// Physics: Gyroscope precession and spin visualized. Spin speed = angular velocity. Tilt = axis angle.

export default function GyroVisualization({ spinSpeed, tiltAngle, friction }) {
  const canvasRef = useRef(null);
  const animationRef = useRef();
  const angleRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let lastTime = performance.now();

    function drawGyro(angle, tilt) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((tilt * Math.PI) / 180);
      ctx.rotate(angle);
      // Draw gyro disk
      ctx.beginPath();
      ctx.arc(0, 0, 60, 0, 2 * Math.PI);
      ctx.strokeStyle = '#1976d2';
      ctx.lineWidth = 6;
      ctx.stroke();
      // Draw axis
      ctx.beginPath();
      ctx.moveTo(0, -80);
      ctx.lineTo(0, 80);
      ctx.strokeStyle = '#d32f2f';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();
    }

    function animate(now) {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      // Friction reduces spin speed
      const effectiveSpin = Math.max(0, spinSpeed - friction * dt * spinSpeed);
      angleRef.current += effectiveSpin * dt;
      drawGyro(angleRef.current, tiltAngle);
      animationRef.current = requestAnimationFrame(animate);
    }

    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, [spinSpeed, tiltAngle, friction]);

  return (
    <div className="gyro-visualization">
      <canvas ref={canvasRef} width={300} height={300} style={{ background: '#f5f5f5', borderRadius: '12px' }} />
    </div>
  );
}
