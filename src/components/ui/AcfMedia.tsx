"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { wpImageSrc } from "@/lib/wpImage";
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

interface AcfMediaProps {
  media: AcfMediaValue;
  className?: string;
  alt?: string;
  /** `sizes` attribute for responsive images. */
  sizes?: string;
  /** Above-the-fold LCP image: preload it. Otherwise lazy-loaded near the viewport. */
  priority?: boolean;
  /** Smallest WordPress rendition width (px) to use as the optimizer source. */
  sourceWidth?: number;
  /** For videos: only play when true (e.g. the active slide). Defaults to true. */
  active?: boolean;
}

/**
 * Renders an ACF media field as a next/image or <video> based on its file type.
 * Videos are only fetched when close to the viewport and only play while visible
 * (and `active`), so offscreen/inactive videos don't slow the page down.
 */
export function AcfMedia({
  media,
  className,
  alt = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  sourceWidth = 1536,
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

  // Use a WordPress-generated copy (not the multi-MB original) as the optimizer's source.
  const source =
    (media && typeof media === "object" ? wpImageSrc(media, sourceWidth) : null) ?? { src: url };
  const sizing =
    source.width && source.height
      ? { width: source.width, height: source.height }
      : { fill: true as const };

  // next/image serves resized AVIF/WebP variants of that source.
  return (
    <Image
      className={cn(className)}
      src={source.src}
      {...sizing}
      sizes={sizes}
      alt={objAlt}
      preload={priority}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
