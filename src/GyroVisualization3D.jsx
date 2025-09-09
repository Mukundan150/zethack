import React, { useRef, useEffect } from 'react';

// Physics: 3D gyroscope visualization using WebGL (Three.js)
import * as THREE from 'three';

export default function GyroVisualization3D({ spinSpeed, tiltAngle, friction }) {
  const mountRef = useRef(null);
  const requestRef = useRef();
  const angleRef = useRef(0);
  const spinRef = useRef(spinSpeed);

  useEffect(() => {
    const width = 320, height = 320;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 300);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    mountRef.current.appendChild(renderer.domElement);

    // Gyro disk
    const diskGeometry = new THREE.TorusGeometry(60, 8, 16, 100);
    const diskMaterial = new THREE.MeshPhongMaterial({ color: 0x1976d2 });
    const disk = new THREE.Mesh(diskGeometry, diskMaterial);
    scene.add(disk);

    // Axis
    const axisGeometry = new THREE.CylinderGeometry(3, 3, 160, 32);
    const axisMaterial = new THREE.MeshPhongMaterial({ color: 0xd32f2f });
    const axis = new THREE.Mesh(axisGeometry, axisMaterial);
    axis.rotation.z = Math.PI / 2;
    scene.add(axis);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.7);
    dirLight.position.set(100, 100, 200);
    scene.add(dirLight);

    // Animation
    let lastTime = performance.now();
    function animate(now) {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      // Friction reduces spin speed
      spinRef.current = Math.max(0, spinSpeed - friction * dt * spinSpeed);
      angleRef.current += spinRef.current * dt * 0.03; // scale for visual speed
      disk.rotation.z = angleRef.current;
      disk.rotation.x = (tiltAngle * Math.PI) / 180;
      axis.rotation.x = (tiltAngle * Math.PI) / 180;
      renderer.render(scene, camera);
      requestRef.current = requestAnimationFrame(animate);
    }
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(requestRef.current);
      mountRef.current.removeChild(renderer.domElement);
    };
  }, [spinSpeed, tiltAngle, friction]);

  return (
    <div className="gyro-visualization-3d" ref={mountRef} style={{ width: 320, height: 320, background: '#f5f5f5', borderRadius: '12px' }} />
  );
}
