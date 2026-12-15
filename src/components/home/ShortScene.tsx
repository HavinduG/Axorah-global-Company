"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Sphere,
} from "@react-three/drei";
import * as THREE from "three";
import { StudioEnvironment } from "./StudioEnvironment";

// Interface for individual particles tracking their coordinates and speed.
interface ParticleData {
  x: number;
  y: number;
  z: number;
  speed: number;
}

const RisingParticles = () => {
  const count = 300;
  const meshRef = useRef<THREE.InstancedMesh>(null);

  // Create random particles spanning the scene
  const particles = useMemo<ParticleData[]>(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 20; // Spread horizontally
      const y = (Math.random() - 0.5) * 15 - 5; // Spread vertically and lower
      const z = (Math.random() - 0.5) * 10 - 5; // Spread on Z
      const speed = Math.random() * 0.02 + 0.01; // Vary rising speed
      temp.push({ x, y, z, speed });
    }
    return temp;
  }, [count]);

  // Use a single dummy object to construct transformation matrices
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    if (!meshRef.current) return;

    particles.forEach((particle, i) => {
      // Update vertical position
      particle.y += particle.speed;

      // Loop back to bottom once it exceeds top threshold
      if (particle.y > 6) {
        particle.y = -8;
      }

      // Apply coordinates to dummy and set Matrix on instance
      dummy.position.set(particle.x, particle.y, particle.z);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });

    // Notify Three.js to re-render the matrix array
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      {/* Small Glowing Orbs */}
      <sphereGeometry args={[0.03, 8, 8]} />
      <meshBasicMaterial color="#3b82f6" />
    </instancedMesh>
  );
};

const AbstractHand = () => {
  // A stylized, pulsating abstract shape representing continuous upward growth/energy
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      {/* Elongated along Y to simulate a vertical reach or aura */}
      <Sphere args={[1, 64, 64]} scale={[1.2, 2.2, 1.2]}>
        <MeshDistortMaterial
          color="#000000"
          emissive="#1e3a8a" // Deep blue glow
          emissiveIntensity={1.5} // High intensity for digital feel
          attach="material"
          distort={0.4} // Creates the organic liquid-slash-energy movement
          speed={2} // Speed of distortion wave
          roughness={0.1}
          metalness={0.9}
          wireframe={true} // Highly technical wireframe aesthetic
        />
      </Sphere>
    </Float>
  );
};


export default function ShortScene() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} />
      <AbstractHand />
      <RisingParticles />
      <StudioEnvironment />
    </Canvas>
  );
}
