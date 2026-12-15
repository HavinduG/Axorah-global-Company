"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

const Constellation = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  const count = 350; // number of stars
  const distance = 30; // spread distance
  const connectionDistance = 4; // distance to connect lines
  const mouseConnectionRadius = 10; // distance around mouse to connect more

  // particles and initial positions
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * distance;
      const y = (Math.random() - 0.5) * distance;
      const z = (Math.random() - 0.5) * distance * 0.5; // less depth
      temp.push({ x, y, z });
    }
    return temp;
  }, []);

  const positions = useMemo(() => new Float32Array(count * 3), [count]);

  // line material
  const lineMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        opacity: 0.7,
      }),
    [],
  );

  useFrame((state) => {
    if (!pointsRef.current || !linesRef.current) return;

    const time = state.clock.elapsedTime;

    // 1. Update particle positions with sine noise for organic movement
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const p = particles[i];

      // tiny organic drift
      positions[i3] = p.x + Math.sin(time * 0.3 + p.y) * 0.4;
      positions[i3 + 1] = p.y + Math.cos(time * 0.2 + p.x) * 0.4;
      positions[i3 + 2] = p.z + Math.sin(time * 0.4 + p.z) * 0.4;
    }

    pointsRef.current.geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );

    // 2. Draw lines based on proximity
    const linePositions = [];
    const lineColors = [];

    // Map pointer to 3D roughly
    const mx = (state.pointer.x * distance) / 2;
    const my = (state.pointer.y * distance) / 2;
    const mouseVec = new THREE.Vector3(mx, my, 0);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const p1 = new THREE.Vector3(
        positions[i3],
        positions[i3 + 1],
        positions[i3 + 2],
      );
      const distToMouse = p1.distanceTo(mouseVec);

      for (let j = i + 1; j < count; j++) {
        const j3 = j * 3;
        const p2 = new THREE.Vector3(
          positions[j3],
          positions[j3 + 1],
          positions[j3 + 2],
        );
        const dist = p1.distanceTo(p2);

        let alpha = 0;

        // Connection logically
        if (
          distToMouse < mouseConnectionRadius &&
          dist < connectionDistance * 1.5
        ) {
          alpha = 1.0 - dist / (connectionDistance * 1.5);
        } else if (dist < connectionDistance) {
          alpha = 0.25 * (1.0 - dist / connectionDistance);
        }

        if (alpha > 0) {
          linePositions.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
          // Additive blending uses RGB as alpha
          lineColors.push(alpha, alpha, alpha, alpha, alpha, alpha);
        }
      }
    }

    linesRef.current.geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3),
    );
    linesRef.current.geometry.setAttribute(
      "color",
      new THREE.Float32BufferAttribute(lineColors, 3),
    );

    // slight ambient camera pan
    state.camera.position.x = Math.sin(time * 0.05) * 1.0;
    state.camera.position.y = Math.cos(time * 0.05) * 1.0;
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry />
        <pointsMaterial
          size={0.06}
          color="#ffffff"
          transparent
          opacity={0.5}
          sizeAttenuation
        />
      </points>
      <lineSegments ref={linesRef} material={lineMaterial}>
        <bufferGeometry />
      </lineSegments>
    </group>
  );
};


export default function WorkScene() {
  return (
    <Canvas>
      <PerspectiveCamera makeDefault position={[0, 0, 15]} fov={60} />
      <Constellation />
    </Canvas>
  );
}
