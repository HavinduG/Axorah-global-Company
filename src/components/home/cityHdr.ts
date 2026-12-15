// Kept free of three/drei imports so page sections can preload it cheaply.
// City photo reflections (Poly Haven "Potsdamer Platz", CC0), downscaled to 512x256.
export const CITY_HDR = "/hdri/city-512.hdr";

/** Fetch the HDR into the HTTP cache ahead of time (used by LazyMount `preload`). */
export const preloadCityHdr = () => fetch(CITY_HDR).catch(() => undefined);
