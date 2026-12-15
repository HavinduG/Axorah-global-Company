/**
 * Pick a WordPress-generated rendition of an upload instead of the original.
 *
 * next/image downloads its source with a fixed 7s timeout (not configurable).
 * Original uploads here are often 1.5-5 MB PNGs, which can exceed that and make
 * /_next/image return 500. WordPress already stores smaller copies (768/1024/1536px),
 * so we hand the optimizer the smallest copy that is still big enough.
 */

type WpSizes = Record<string, string | number | undefined>;

export interface WpImageLike {
  url?: string;
  width?: number;
  height?: number;
  sizes?: WpSizes;
}

// Smallest first. "thumbnail" is WordPress's 150px square crop (fine for avatars).
const SIZE_KEYS = ["thumbnail", "medium", "medium_large", "large", "1536x1536", "2048x2048"] as const;

export function wpImageSrc(
  image: WpImageLike | null | undefined,
  minWidth: number,
): { src: string; width?: number; height?: number } | null {
  if (!image?.url) return null;

  const s = image.sizes;
  if (s) {
    for (const key of SIZE_KEYS) {
      const url = s[key];
      const w = s[`${key}-width`];
      const h = s[`${key}-height`];
      if (typeof url === "string" && typeof w === "number" && typeof h === "number" && w >= minWidth) {
        return { src: url, width: w, height: h };
      }
    }
  }

  return { src: image.url, width: image.width, height: image.height };
}
