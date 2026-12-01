"use client";

import { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, PerspectiveCamera } from "@react-three/drei";
import { useInView } from "framer-motion";
import { ServiceScenes, SERVICE_PALETTES } from "./ServiceScenes";

/**
 * Self-contained 3D panel for one service. Rendering pauses while the panel is
 * off-screen, so several of these on one page stay cheap.
 */
export function ServiceCanvas({ index }: { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "100px" });
  const p = SERVICE_PALETTES[index % SERVICE_PALETTES.length];

  return (
    <div ref={ref} className="absolute inset-0">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 35% 40%, ${p.a}33, transparent 55%), radial-gradient(circle at 70% 70%, ${p.b}26, transparent 50%)`,
        }}
      />
      <div aria-hidden className="absolute inset-0 bg-grid-fade opacity-60" />
      <Canvas
        className="w-full h-full"
        dpr={[1, 1.75]}
        frameloop={inView ? "always" : "never"}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 6.2]} fov={45} />
        <ambientLight intensity={0.4} />
        <pointLight position={[-4, 3, 4]} intensity={30} color={p.a} />
        <pointLight position={[4, -2, 3]} intensity={25} color={p.b} />
        <directionalLight position={[0, 5, 5]} intensity={0.8} />
        <Environment preset="city" />
        <ServiceScenes activeIndex={inView ? index : -1} />
      </Canvas>
    </div>
  );
}
