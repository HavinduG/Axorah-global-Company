// Kept separate from ServiceScenes so importing colours doesn't pull in three.js.
export type Palette = { a: string; b: string; c: string };

export const SERVICE_PALETTES: Palette[] = [
  { a: "#6366f1", b: "#38bdf8", c: "#a855f7" }, // Web & App
  { a: "#a855f7", b: "#ec4899", c: "#6366f1" }, // Marketing & SEO
  { a: "#38bdf8", b: "#6366f1", c: "#22d3ee" }, // Software systems
  { a: "#ec4899", b: "#a855f7", c: "#38bdf8" }, // UI/UX design
];
