"use client";

import { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { StudioEnvironment } from "./StudioEnvironment";
import { useInView } from "framer-motion";
import { ServiceScenes } from "./ServiceScenes";
import { SERVICE_PALETTES } from "./servicePalettes";

/** WebGL part of ServiceCanvas. Rendering pauses while off-screen. */
export default function ServiceCanvasScene({ index }: { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "100px" });
  const p = SERVICE_PALETTES[index % SERVICE_PALETTES.length];

  return (
    <div ref={ref} className="absolute inset-0">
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
        <StudioEnvironment />
        <ServiceScenes activeIndex={inView ? index : -1} />
      </Canvas>
    </div>
  );
}
