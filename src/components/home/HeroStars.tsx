"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import type * as THREE from "three";

function generateSphere(count: number, radius: number) {
    const points = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        const r = radius * Math.cbrt(Math.random());
        const theta = Math.random() * 2 * Math.PI;
        const phi = Math.acos(2 * Math.random() - 1);
        points[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        points[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        points[i * 3 + 2] = r * Math.cos(phi);
    }
    return points;
}

function StarField({ count }: { count: number }) {
    const ref = useRef<THREE.Points>(null);
    const group = useRef<THREE.Group>(null);
    const [sphere] = useState(() => generateSphere(count, 1.5));

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 10;
            ref.current.rotation.y -= delta / 15;
        }
        // Gently tilt the whole field toward the pointer
        if (group.current) {
            group.current.rotation.x += (state.pointer.y * 0.15 - group.current.rotation.x) * 0.05;
            group.current.rotation.y += (state.pointer.x * 0.15 - group.current.rotation.y) * 0.05;
        }
    });

    return (
        <group ref={group}>
            <group rotation={[0, 0, Math.PI / 4]}>
                <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
                    <PointMaterial
                        transparent
                        color="#7c74ff"
                        size={0.005}
                        sizeAttenuation
                        depthWrite={false}
                    />
                </Points>
            </group>
        </group>
    );
}

export default function HeroStars({ count }: { count: number }) {
    return (
        <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 1.5]}>
            <StarField count={count} />
        </Canvas>
    );
}
