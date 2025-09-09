import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

// Physics: 3D gyroscope visualization using Three.js
export default function Gyro3D({ spinSpeed, tiltAngle, friction, running }) {
  const mountRef = useRef(null);
  const requestRef = useRef();
  const angleRef = useRef(0);
  const spinRef = useRef(spinSpeed);

  useEffect(() => {
    const width = 320, height = 320;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf5f5f5);
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 300);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    const mountNode = mountRef.current;
    mountNode.appendChild(renderer.domElement);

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
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.7);
    dirLight.position.set(100, 100, 200);
    scene.add(dirLight);

    function animate() {
      if (running) {
        spinRef.current = Math.max(0, spinSpeed - friction * 0.01 * spinSpeed);
        angleRef.current += spinRef.current * 0.02;
      }
      disk.rotation.y = angleRef.current;
      disk.rotation.x = (tiltAngle * Math.PI) / 180;
      axis.rotation.x = (tiltAngle * Math.PI) / 180;
      renderer.render(scene, camera);
      requestRef.current = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      cancelAnimationFrame(requestRef.current);
      mountNode.removeChild(renderer.domElement);
      disk.geometry.dispose();
      disk.material.dispose();
      axis.geometry.dispose();
      axis.material.dispose();
    };
  }, [spinSpeed, tiltAngle, friction, running]);

  return (
    <div className="gyro-visualization" ref={mountRef} style={{ width: 320, height: 320, borderRadius: '12px' }} />
  );
}
