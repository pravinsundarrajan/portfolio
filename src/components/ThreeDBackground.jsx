import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeDBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // --- Scene, Camera, Renderer Setup ---
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xff7a30, 2.5, 80); // Orange glowing accent light
    pointLight.position.set(0, 0, 15);
    scene.add(pointLight);

    const whiteLight = new THREE.PointLight(0xffffff, 1.5, 100); // White directional light
    whiteLight.position.set(20, 20, 20);
    scene.add(whiteLight);

    // --- Add 3D Particles (Nebula Starfield) ---
    const particleCount = 1200;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      // Scatter particles in a large 3D volume
      particlePositions[i] = (Math.random() - 0.5) * 120; // X
      particlePositions[i + 1] = (Math.random() - 0.5) * 120; // Y
      particlePositions[i + 2] = (Math.random() - 0.5) * 80; // Z
    }

    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );

    // Renders custom round dots for particles
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 16, 16);
    const particleTexture = new THREE.CanvasTexture(canvas);

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.4,
      map: particleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.6
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // --- THREE.Clock for time-based calculations ---
    const clock = new THREE.Clock();

    // --- Floating Wireframe Geometries ---
    
    // 1. Morphing Wireframe Sphere (Blob)
    const sphereGeo = new THREE.SphereGeometry(5, 48, 48);
    const originalSpherePositions = sphereGeo.attributes.position.clone();
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0xff7a30, // Orange
      wireframe: true,
      transparent: true,
      opacity: 0.16
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    sphereMesh.position.set(-18, 8, -5);
    scene.add(sphereMesh);

    // 2. Nested Gyroscopic Orbital Rings Group
    const gyroGroup = new THREE.Group();
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x00ffff, // Cyan
      wireframe: true,
      transparent: true,
      opacity: 0.15
    });
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xff7a30, // Orange
      wireframe: true,
      transparent: true,
      opacity: 0.12
    });
    const ringMat3 = new THREE.MeshBasicMaterial({
      color: 0x999999, // Gray
      wireframe: true,
      transparent: true,
      opacity: 0.1
    });
    const torusGeo1 = new THREE.TorusGeometry(6, 0.08, 8, 64);
    const torusGeo2 = new THREE.TorusGeometry(7, 0.06, 8, 64);
    const torusGeo3 = new THREE.TorusGeometry(8, 0.04, 8, 64);

    const ring1 = new THREE.Mesh(torusGeo1, ringMat1);
    const ring2 = new THREE.Mesh(torusGeo2, ringMat2);
    const ring3 = new THREE.Mesh(torusGeo3, ringMat3);

    gyroGroup.add(ring1);
    gyroGroup.add(ring2);
    gyroGroup.add(ring3);
    gyroGroup.position.set(5, 12, -15);
    scene.add(gyroGroup);

    // 3. Dual-rendered Icosahedron (Wireframe + Glowing Vertices)
    const icoGeo = new THREE.IcosahedronGeometry(4.5, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6, // Blue
      wireframe: true,
      transparent: true,
      opacity: 0.22
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);

    const icoPointsMat = new THREE.PointsMaterial({
      color: 0xff7a30, // Orange glowing vertices
      size: 0.35,
      transparent: true,
      opacity: 0.75,
      map: particleTexture,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const icoPoints = new THREE.Points(icoGeo, icoPointsMat);
    icoMesh.add(icoPoints);
    icoMesh.position.set(16, -10, -8);
    scene.add(icoMesh);

    // --- Interactive Mouse & Scroll Events ---
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e) => {
      // Normalize coordinate metrics (-1 to 1)
      mouseX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      mouseY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    // --- Animation Loop ---
    let scrollY = window.scrollY;

    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll);

    let reqId;
    const animate = () => {
      reqId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Deform sphere geometry dynamically
      const spherePos = sphereGeo.attributes.position;
      const tempV = new THREE.Vector3();
      for (let i = 0; i < spherePos.count; i++) {
        tempV.fromBufferAttribute(originalSpherePositions, i);
        const length = tempV.length();
        const dir = tempV.clone().normalize();
        const wave = Math.sin(tempV.x * 0.4 + time * 1.5) * Math.cos(tempV.y * 0.4 + time * 1.5) * 0.9 +
                     Math.sin(tempV.z * 0.6 - time * 1.0) * 0.4;
        tempV.copy(dir).multiplyScalar(length + wave);
        spherePos.setXYZ(i, tempV.x, tempV.y, tempV.z);
      }
      spherePos.needsUpdate = true;

      // Rotate sphere
      sphereMesh.rotation.y += 0.002;
      sphereMesh.rotation.x += 0.0015;

      // Rotate Gyroscope Rings on different axes
      ring1.rotation.x += 0.006;
      ring1.rotation.y += 0.008;

      ring2.rotation.y += 0.009;
      ring2.rotation.z += 0.005;

      ring3.rotation.x += 0.004;
      ring3.rotation.z += 0.007;

      gyroGroup.rotation.y += 0.001;

      // Rotate Dual-rendered Icosahedron
      icoMesh.rotation.y -= 0.003;
      icoMesh.rotation.x += 0.002;
      icoMesh.rotation.z += 0.0015;

      // Slowly rotate the entire particle field
      particles.rotation.y += 0.0006;
      particles.rotation.x += 0.0002;

      // Interpolate pointer highlight light position
      targetX += (mouseX * 25 - targetX) * 0.08;
      targetY += (-mouseY * 20 - targetY) * 0.08;
      pointLight.position.x = targetX;
      pointLight.position.y = targetY;

      // Parallax effect: map camera Y position to user scroll depth
      const scrollRatio = scrollY / (document.documentElement.scrollHeight - window.innerHeight || 1);
      camera.position.y = -scrollRatio * 35; 
      camera.position.x = mouseX * 2; // subtle panning relative to mouse horizontal moves

      renderer.render(scene, camera);
    };

    animate();

    // --- Cleanup ---
    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);

      // Recursively dispose components
      sphereGeo.dispose();
      torusGeo1.dispose();
      torusGeo2.dispose();
      torusGeo3.dispose();
      icoGeo.dispose();

      sphereMat.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      ringMat3.dispose();
      icoMat.dispose();
      icoPointsMat.dispose();

      particleGeometry.dispose();
      particleMaterial.dispose();
      particleTexture.dispose();

      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="three-canvas-container" />;
}
