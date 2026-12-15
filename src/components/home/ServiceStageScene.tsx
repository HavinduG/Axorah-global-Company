"use client";

import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { StudioEnvironment } from "./StudioEnvironment";
import { ServiceScenes } from "./ServiceScenes";
import { SERVICE_PALETTES } from "./servicePalettes";

/** Sticky desktop 3D stage used by InteractiveScrollLayout. */
export default function ServiceStageScene({ activeIndex }: { activeIndex: number }) {
  const activePalette = SERVICE_PALETTES[activeIndex % SERVICE_PALETTES.length];
  return (
    <Canvas className="w-full h-full" dpr={[1, 1.75]}>
      <PerspectiveCamera makeDefault position={[0, 0, 6.2]} fov={45} />
      <ambientLight intensity={0.4} />
      <pointLight position={[-4, 3, 4]} intensity={30} color={activePalette.a} />
      <pointLight position={[4, -2, 3]} intensity={25} color={activePalette.b} />
      <directionalLight position={[0, 5, 5]} intensity={0.8} />
      <StudioEnvironment />
      <ServiceScenes activeIndex={activeIndex} />
    </Canvas>
  );
}
