"use client";

import { Suspense } from "react";
import { Environment, Lightformer } from "@react-three/drei";
import { CITY_HDR } from "./cityHdr";

/** Instant, download-free reflections built from light panels. */
function LightPanels() {
  return (
    <Environment resolution={256} frames={1}>
      <group rotation={[-Math.PI / 3, 0, 1]}>
        <Lightformer form="circle" intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={2} />
        <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} />
        <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, -1, -1]} scale={2} />
        <Lightformer form="circle" intensity={2} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={8} />
      </group>
    </Environment>
  );
}

/**
 * Scene lighting: draws immediately with the light panels, then swaps to the
 * realistic city reflections as soon as the (small, same-origin) HDR has loaded.
 * The scene itself never waits for the download.
 */
export function StudioEnvironment() {
  return (
    <Suspense fallback={<LightPanels />}>
      <Environment files={CITY_HDR} />
    </Suspense>
  );
}
