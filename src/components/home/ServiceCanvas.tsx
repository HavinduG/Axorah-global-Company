"use client";

import dynamic from "next/dynamic";
import { preloadCityHdr } from "./cityHdr";
import { LazyMount } from "@/components/ui/LazyMount";
import { SERVICE_PALETTES } from "./servicePalettes";

// three.js + the scene only load once this panel nears the viewport.
const loadScene = () => import("./ServiceCanvasScene");
const preloadScene = () => Promise.all([loadScene(), preloadCityHdr()]);
const ServiceCanvasScene = dynamic(loadScene, { ssr: false });

/**
 * Self-contained 3D panel for one service. The WebGL canvas is mounted lazily
 * and pauses while off-screen, so several of these on one page stay cheap.
 */
export function ServiceCanvas({ index }: { index: number }) {
  const p = SERVICE_PALETTES[index % SERVICE_PALETTES.length];

  return (
    <div className="absolute inset-0">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 35% 40%, ${p.a}33, transparent 55%), radial-gradient(circle at 70% 70%, ${p.b}26, transparent 50%)`,
        }}
      />
      <div aria-hidden className="absolute inset-0 bg-grid-fade opacity-60" />
      <LazyMount preload={preloadScene}>
        <ServiceCanvasScene index={index} />
      </LazyMount>
    </div>
  );
}
