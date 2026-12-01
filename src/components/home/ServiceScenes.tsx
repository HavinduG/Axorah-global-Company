"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  Line,
  MeshDistortMaterial,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";

/**
 * Four hand-built 3D scenes, one per service, in the site's indigo / purple / sky palette.
 * Only the active scene is visible; the others shrink away with a spin transition.
 */

export type Palette = { a: string; b: string; c: string };

export const SERVICE_PALETTES: Palette[] = [
  { a: "#6366f1", b: "#38bdf8", c: "#a855f7" }, // Web & App
  { a: "#a855f7", b: "#ec4899", c: "#6366f1" }, // Marketing & SEO
  { a: "#38bdf8", b: "#6366f1", c: "#22d3ee" }, // Software systems
  { a: "#ec4899", b: "#a855f7", c: "#38bdf8" }, // UI/UX design
];

const damp = THREE.MathUtils.damp;

/* ---------- transition wrapper ---------- */
function Slot({ active, children }: { active: boolean; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    const s = damp(g.scale.x, active ? 1 : 0.001, 5, dt);
    g.scale.setScalar(s);
    g.rotation.y = damp(g.rotation.y, active ? 0 : -Math.PI * 0.6, 4, dt);
    g.position.y = damp(g.position.y, active ? 0 : -1.5, 4, dt);
    g.visible = s > 0.01;
  });
  return (
    <group ref={ref} scale={0.001} position={[0, -1.5, 0]} rotation={[0, -Math.PI * 0.6, 0]}>
      {children}
    </group>
  );
}

/* Glass panel with a coloured glowing rim */
function GlassPanel({
  size,
  rim,
  radius = 0.08,
  rimOpacity = 0.45,
}: {
  size: [number, number];
  rim: string;
  radius?: number;
  rimOpacity?: number;
}) {
  return (
    <group>
      <RoundedBox args={[size[0] + 0.06, size[1] + 0.06, 0.03]} radius={radius + 0.01} position={[0, 0, -0.04]}>
        <meshBasicMaterial color={rim} transparent opacity={rimOpacity} toneMapped={false} />
      </RoundedBox>
      <RoundedBox args={[size[0], size[1], 0.07]} radius={radius} smoothness={4}>
        <meshPhysicalMaterial color="#0c0c18" roughness={0.2} metalness={0.5} clearcoat={1} clearcoatRoughness={0.15} />
      </RoundedBox>
    </group>
  );
}

/* A flat plane whose left edge sits at x=0, so scaling X grows it to the right */
function useLeftAnchoredPlane(w: number, h: number) {
  return useMemo(() => new THREE.PlaneGeometry(w, h).translate(w / 2, 0, 0), [w, h]);
}

/* ---------- 01 Web & App: browser window + phone ---------- */
function WebScene({ p }: { p: Palette }) {
  const lines = useRef<THREE.Group>(null);
  const tiles = useRef<THREE.Group>(null);
  const lineGeo = useLeftAnchoredPlane(1.5, 0.07);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    lines.current?.children.forEach((m, i) => {
      m.scale.x = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.9 + i * 0.8));
    });
    tiles.current?.children.forEach((m, i) => {
      const s = 0.85 + 0.15 * Math.sin(t * 2 + i);
      m.scale.set(s, s, 1);
    });
  });

  const lineColors = [p.a, p.b, "#ffffff", p.c, p.b];

  return (
    <group>
      <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.5}>
        <group position={[-0.4, 0.25, 0]} rotation={[0.05, 0.35, 0]}>
          <GlassPanel size={[3.2, 2.1]} rim={p.a} />
          {/* top bar */}
          <mesh position={[0, 0.92, 0.04]}>
            <planeGeometry args={[3.1, 0.2]} />
            <meshBasicMaterial color="#161628" />
          </mesh>
          {["#ef4444", "#eab308", "#22c55e"].map((c, i) => (
            <mesh key={c} position={[-1.42 + i * 0.13, 0.92, 0.05]}>
              <circleGeometry args={[0.035, 20]} />
              <meshBasicMaterial color={c} toneMapped={false} />
            </mesh>
          ))}
          <mesh position={[0.15, 0.92, 0.05]}>
            <planeGeometry args={[1.4, 0.09]} />
            <meshBasicMaterial color="#2a2a44" />
          </mesh>
          {/* hero banner */}
          <mesh position={[-0.5, 0.38, 0.04]}>
            <planeGeometry args={[1.85, 0.72]} />
            <meshBasicMaterial color={p.a} transparent opacity={0.9} toneMapped={false} />
          </mesh>
          <mesh position={[0.98, 0.38, 0.04]}>
            <planeGeometry args={[0.95, 0.72]} />
            <meshBasicMaterial color={p.c} transparent opacity={0.55} toneMapped={false} />
          </mesh>
          {/* animated "code" lines */}
          <group ref={lines}>
            {lineColors.map((c, i) => (
              <mesh key={i} geometry={lineGeo} position={[-1.42 + (i % 2) * 0.12, -0.18 - i * 0.15, 0.04]}>
                <meshBasicMaterial color={c} transparent opacity={c === "#ffffff" ? 0.35 : 0.8} toneMapped={false} />
              </mesh>
            ))}
          </group>
          {/* side cards */}
          {[0, 1].map((i) => (
            <mesh key={i} position={[0.98, -0.3 - i * 0.42, 0.04]}>
              <planeGeometry args={[0.95, 0.34]} />
              <meshBasicMaterial color="#1c1c33" />
            </mesh>
          ))}
        </group>
      </Float>

      {/* phone */}
      <Float speed={2.2} rotationIntensity={0.35} floatIntensity={1.1}>
        <group position={[1.6, -0.55, 0.9]} rotation={[0.05, -0.4, 0.06]}>
          <GlassPanel size={[0.82, 1.62]} rim={p.b} radius={0.12} rimOpacity={0.6} />
          <mesh position={[0, 0.7, 0.04]}>
            <planeGeometry args={[0.24, 0.05]} />
            <meshBasicMaterial color="#000" />
          </mesh>
          <mesh position={[0, 0.38, 0.04]}>
            <planeGeometry args={[0.66, 0.38]} />
            <meshBasicMaterial color={p.b} transparent opacity={0.85} toneMapped={false} />
          </mesh>
          <group ref={tiles}>
            {Array.from({ length: 6 }).map((_, i) => (
              <mesh key={i} position={[-0.21 + (i % 3) * 0.21, -0.05 - Math.floor(i / 3) * 0.24, 0.045]}>
                <planeGeometry args={[0.16, 0.16]} />
                <meshBasicMaterial color={[p.a, p.c, p.b][i % 3]} transparent opacity={0.8} toneMapped={false} />
              </mesh>
            ))}
          </group>
          <mesh position={[0, -0.65, 0.04]}>
            <planeGeometry args={[0.5, 0.12]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.85} />
          </mesh>
        </group>
      </Float>

      {/* code bracket glyph */}
      <Float speed={3} rotationIntensity={1} floatIntensity={1.5}>
        <mesh position={[-2.05, -1.05, 0.6]} rotation={[0.4, 0.3, 0]}>
          <torusGeometry args={[0.22, 0.05, 16, 48]} />
          <meshStandardMaterial color={p.c} emissive={p.c} emissiveIntensity={0.8} metalness={0.6} roughness={0.2} />
        </mesh>
      </Float>
      <Sparkles count={40} scale={[6, 4, 3]} size={2.5} speed={0.4} color={p.b} />
    </group>
  );
}

/* ---------- 02 Marketing & SEO: growing bars + trend line ---------- */
const BAR_HEIGHTS = [0.55, 0.8, 0.7, 1.15, 1.55, 2.05];

function MarketingScene({ p }: { p: Palette }) {
  const bars = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);
  const tip = useRef<THREE.Mesh>(null);

  const colors = useMemo(() => {
    const a = new THREE.Color(p.c);
    const b = new THREE.Color(p.b);
    return BAR_HEIGHTS.map((_, i) => a.clone().lerp(b, i / (BAR_HEIGHTS.length - 1)));
  }, [p]);

  const trend = useMemo(
    () => BAR_HEIGHTS.map((h, i) => new THREE.Vector3(-1.05 + i * 0.42, -1.2 + h + 0.3, 0.35)),
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    bars.current?.children.forEach((b, i) => {
      const h = BAR_HEIGHTS[i] * (0.88 + 0.12 * Math.sin(t * 1.6 + i * 0.9));
      b.scale.y = h;
      b.position.y = -1.2 + h / 2;
    });
    if (rings.current) {
      rings.current.rotation.z = t * 0.25;
      rings.current.children.forEach((r, i) => {
        r.rotation.x = Math.PI / 2.3 + Math.sin(t * 0.6 + i) * 0.15;
      });
    }
    if (tip.current) tip.current.scale.setScalar(1 + 0.25 * Math.sin(t * 4));
  });

  const last = trend[trend.length - 1];

  return (
    <group rotation={[0.15, -0.35, 0]}>
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.4}>
        {/* base */}
        <RoundedBox args={[3, 0.08, 1.1]} radius={0.03} position={[0, -1.25, 0]}>
          <meshPhysicalMaterial color="#0c0c18" metalness={0.6} roughness={0.25} clearcoat={1} />
        </RoundedBox>
        <group ref={bars}>
          {BAR_HEIGHTS.map((h, i) => (
            <RoundedBox key={i} args={[0.3, 1, 0.3]} radius={0.04} position={[-1.05 + i * 0.42, -1.2 + h / 2, 0]}>
              <meshPhysicalMaterial
                color={colors[i]}
                emissive={colors[i]}
                emissiveIntensity={0.45}
                metalness={0.3}
                roughness={0.15}
                clearcoat={1}
                transparent
                opacity={0.92}
              />
            </RoundedBox>
          ))}
        </group>
        <Line points={trend} color={p.b} lineWidth={3} toneMapped={false} />
        {trend.map((v, i) => (
          <mesh key={i} position={v}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshBasicMaterial color="#ffffff" toneMapped={false} />
          </mesh>
        ))}
        <mesh ref={tip} position={last}>
          <sphereGeometry args={[0.14, 24, 24]} />
          <meshBasicMaterial color={p.b} transparent opacity={0.35} toneMapped={false} />
        </mesh>
        {/* arrow head */}
        <mesh position={[last.x + 0.12, last.y + 0.12, last.z]} rotation={[0, 0, -Math.PI / 4]}>
          <coneGeometry args={[0.1, 0.24, 24]} />
          <meshBasicMaterial color={p.b} toneMapped={false} />
        </mesh>
      </Float>

      {/* target / reach rings */}
      <group ref={rings} position={[0, -0.1, 0]}>
        {[2.1, 2.45, 2.8].map((r, i) => (
          <mesh key={r} rotation={[Math.PI / 2.3, 0, 0]}>
            <torusGeometry args={[r, 0.012, 8, 128]} />
            <meshBasicMaterial color={[p.a, p.c, p.b][i]} transparent opacity={0.55 - i * 0.12} toneMapped={false} />
          </mesh>
        ))}
      </group>
      <Sparkles count={60} scale={[5, 4, 3]} size={3} speed={0.8} color={p.b} />
    </group>
  );
}

/* ---------- 03 Software & Systems: connected node network ---------- */
function fibonacciSphere(n: number, r: number) {
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    pts.push(new THREE.Vector3(Math.cos(th) * rad * r, y * r, Math.sin(th) * rad * r));
  }
  return pts;
}

function SystemsScene({ p }: { p: Palette }) {
  const root = useRef<THREE.Group>(null);
  const core = useRef<THREE.Group>(null);
  const pulses = useRef<THREE.Group>(null);

  const nodes = useMemo(() => fibonacciSphere(18, 1.75), []);
  const edges = useMemo(() => {
    const out: [THREE.Vector3, THREE.Vector3][] = [];
    nodes.forEach((a, i) =>
      nodes.forEach((b, j) => {
        if (j > i && a.distanceTo(b) < 1.45) out.push([a, b]);
      }),
    );
    // spokes to the core
    nodes.forEach((a, i) => {
      if (i % 3 === 0) out.push([a, new THREE.Vector3()]);
    });
    return out;
  }, [nodes]);
  const segPoints = useMemo(() => edges.flatMap(([a, b]) => [a, b]), [edges]);
  const pulseEdges = useMemo(() => edges.filter((_, i) => i % 2 === 0).slice(0, 16), [edges]);

  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    if (root.current) root.current.rotation.y += dt * 0.15;
    if (core.current) {
      core.current.rotation.x = t * 0.5;
      core.current.rotation.y = t * 0.7;
    }
    pulses.current?.children.forEach((m, i) => {
      const [a, b] = pulseEdges[i];
      const k = (t * 0.45 + i * 0.37) % 1;
      m.position.lerpVectors(a, b, k);
    });
  });

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
      <group ref={root} rotation={[0.25, 0, 0.1]}>
        <Line points={segPoints} segments color={p.b} lineWidth={1} transparent opacity={0.45} toneMapped={false} />
        {nodes.map((v, i) => (
          <group key={i} position={v}>
            <mesh>
              <sphereGeometry args={[0.07, 16, 16]} />
              <meshBasicMaterial color={i % 4 === 0 ? "#ffffff" : p.a} toneMapped={false} />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.14, 16, 16]} />
              <meshBasicMaterial color={p.a} transparent opacity={0.18} toneMapped={false} />
            </mesh>
          </group>
        ))}
        <group ref={pulses}>
          {pulseEdges.map((_, i) => (
            <mesh key={i}>
              <sphereGeometry args={[0.04, 12, 12]} />
              <meshBasicMaterial color={p.c} toneMapped={false} />
            </mesh>
          ))}
        </group>
        {/* processing core */}
        <group ref={core}>
          <RoundedBox args={[0.75, 0.75, 0.75]} radius={0.1} smoothness={4}>
            <meshPhysicalMaterial color={p.b} emissive={p.b} emissiveIntensity={0.35} metalness={0.7} roughness={0.15} clearcoat={1} />
          </RoundedBox>
          <mesh>
            <icosahedronGeometry args={[0.75, 1]} />
            <meshBasicMaterial color={p.a} wireframe transparent opacity={0.5} toneMapped={false} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

/* ---------- 04 UI/UX: exploded design layers + liquid blob ---------- */
function DesignScene({ p }: { p: Palette }) {
  const layers = useRef<THREE.Group>(null);
  const swatches = useRef<THREE.Group>(null);
  const layerColors = [p.c, p.b, p.a];

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    layers.current?.children.forEach((l, i) => {
      const spread = 0.45 + 0.2 * Math.sin(t * 0.9);
      l.position.z = (i - 1) * spread;
      l.position.x = (i - 1) * 0.28;
      l.position.y = (1 - i) * 0.18;
    });
    swatches.current?.children.forEach((s, i) => {
      const a = t * 0.6 + (i / 5) * Math.PI * 2;
      s.position.set(Math.cos(a) * 2.2, Math.sin(a * 1.3) * 0.5 - 0.2, Math.sin(a) * 1.1);
    });
  });

  return (
    <group rotation={[0.1, -0.5, 0]}>
      <Float speed={1.3} rotationIntensity={0.2} floatIntensity={0.5}>
        <group ref={layers}>
          {layerColors.map((c, i) => (
            <group key={i}>
              <GlassPanel size={[2.3, 1.5]} rim={c} rimOpacity={0.55} />
              {/* avatar + text lines */}
              <mesh position={[-0.85, 0.45, 0.04]}>
                <circleGeometry args={[0.16, 32]} />
                <meshBasicMaterial color={c} toneMapped={false} />
              </mesh>
              <mesh position={[-0.05, 0.5, 0.04]}>
                <planeGeometry args={[1.1, 0.08]} />
                <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
              </mesh>
              <mesh position={[-0.25, 0.36, 0.04]}>
                <planeGeometry args={[0.7, 0.06]} />
                <meshBasicMaterial color="#ffffff" transparent opacity={0.25} />
              </mesh>
              <mesh position={[0, -0.2, 0.04]}>
                <planeGeometry args={[1.95, 0.6]} />
                <meshBasicMaterial color={c} transparent opacity={0.25} toneMapped={false} />
              </mesh>
              <mesh position={[0.62, -0.58, 0.04]}>
                <planeGeometry args={[0.6, 0.15]} />
                <meshBasicMaterial color={c} toneMapped={false} />
              </mesh>
            </group>
          ))}
        </group>
      </Float>

      {/* liquid creative blob */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1.2}>
        <mesh position={[1.35, 0.95, 0.9]}>
          <sphereGeometry args={[0.42, 64, 64]} />
          <MeshDistortMaterial color={p.a} emissive={p.c} emissiveIntensity={0.4} distort={0.45} speed={2.5} roughness={0.1} metalness={0.35} />
        </mesh>
      </Float>

      {/* orbiting colour swatches */}
      <group ref={swatches}>
        {[p.a, p.b, p.c, "#ffffff", "#f59e0b"].map((c) => (
          <mesh key={c}>
            <sphereGeometry args={[0.11, 24, 24]} />
            <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.6} metalness={0.4} roughness={0.2} />
          </mesh>
        ))}
      </group>
      <Sparkles count={35} scale={[6, 4, 3]} size={2.5} speed={0.4} color={p.a} />
    </group>
  );
}

/* ---------- root ---------- */
const SCENES = [WebScene, MarketingScene, SystemsScene, DesignScene];

export function ServiceScenes({ activeIndex }: { activeIndex: number }) {
  const root = useRef<THREE.Group>(null);
  const idx = activeIndex % SCENES.length;
  // Fit the scenes to whatever shape the panel has (tall/narrow vs wide)
  const { width, height } = useThree((s) => s.viewport);
  const fit = Math.min(1, width / 6, height / 4.9);

  // Whole scene leans gently toward the pointer
  useFrame((state, dt) => {
    const g = root.current;
    if (!g) return;
    g.rotation.y = damp(g.rotation.y, state.pointer.x * 0.35, 3, dt);
    g.rotation.x = damp(g.rotation.x, -state.pointer.y * 0.2, 3, dt);
  });

  return (
    <group ref={root} scale={fit}>
      {SCENES.map((Scene, i) => (
        <Slot key={i} active={i === idx}>
          <Scene p={SERVICE_PALETTES[i]} />
        </Slot>
      ))}
    </group>
  );
}
