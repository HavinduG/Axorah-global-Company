"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * An ACF "File" / "Image" field value. Depending on the field's return
 * format it can be an object (array), a plain URL string, or an attachment ID.
 */
export type AcfMediaValue =
  | {
      url?: string;
      alt?: string;
      title?: string;
      mime_type?: string;
      type?: string;
      width?: number;
      height?: number;
      sizes?: Record<string, string | number>;
    }
  | string
  | number
  | false
  | null
  | undefined;

const VIDEO_EXT = /\.(mp4|webm|ogg|ogv|mov|m4v)(\?.*)?$/i;

export function getMediaUrl(media: AcfMediaValue): string {
  if (!media) return "";
  if (typeof media === "string") return media;
  if (typeof media === "number") return "";
  return media.url || "";
}

export function isVideoMedia(media: AcfMediaValue): boolean {
  if (media && typeof media === "object") {
    if (media.type === "video") return true;
    if (media.mime_type?.startsWith("video/")) return true;
    if (media.type === "image" || media.mime_type?.startsWith("image/")) return false;
  }
  return VIDEO_EXT.test(getMediaUrl(media));
}

/** Build a srcset from the WordPress generated image sizes (if available). */
function buildSrcSet(media: AcfMediaValue): string | undefined {
  if (!media || typeof media !== "object" || !media.sizes) return undefined;
  const s = media.sizes;
  const entries: string[] = [];
  for (const key of ["medium", "medium_large", "large", "1536x1536", "2048x2048"]) {
    const url = s[key];
    const w = s[`${key}-width`];
    if (typeof url === "string" && typeof w === "number" && w > 0) {
      entries.push(`${url} ${w}w`);
    }
  }
  if (media.url && media.width) entries.push(`${media.url} ${media.width}w`);
  return entries.length ? Array.from(new Set(entries)).join(", ") : undefined;
}

interface AcfMediaProps {
  media: AcfMediaValue;
  className?: string;
  alt?: string;
  /** `sizes` attribute for responsive images. */
  sizes?: string;
  /** Load immediately (above-the-fold). Otherwise lazy-loaded near the viewport. */
  priority?: boolean;
  /** For videos: only play when true (e.g. the active slide). Defaults to true. */
  active?: boolean;
}

/**
 * Renders an ACF media field as an <img> or <video> based on its file type.
 * Videos are only fetched when close to the viewport and only play while visible
 * (and `active`), so offscreen/inactive videos don't slow the page down.
 */
export function AcfMedia({
  media,
  className,
  alt = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  active = true,
}: AcfMediaProps) {
  const url = getMediaUrl(media);
  const isVideo = isVideoMedia(media);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [nearViewport, setNearViewport] = useState(priority);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isVideo) return;
    const el = videoRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setNearViewport(true);
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [isVideo]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !isVideo || !nearViewport) return;
    if (visible && active) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [isVideo, nearViewport, visible, active]);

  if (!url) return null;

  if (isVideo) {
    return (
      <video
        ref={videoRef}
        className={className}
        src={nearViewport ? url : undefined}
        muted
        loop
        playsInline
        preload={nearViewport ? "auto" : "none"}
        aria-label={alt || undefined}
      />
    );
  }

  const objAlt =
    media && typeof media === "object" ? media.alt || media.title || alt : alt;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={cn(className)}
      src={url}
      srcSet={buildSrcSet(media)}
      sizes={sizes}
      alt={objAlt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}
