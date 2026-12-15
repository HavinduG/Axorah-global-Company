"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Hand } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { wpImageSrc } from "@/lib/wpImage";
import { WordPressProject } from "@/lib/types";
import { motion } from "framer-motion";

interface ProjectsSectionProps {
  projects: WordPressProject[];
}

const AUTO_SPEED = 40; // px per second
const GAP = 24;

/* ---------- Card with 3D tilt + cursor spotlight ---------- */
function ProjectCard({ project }: { project: WordPressProject }) {
  const ref = useRef<HTMLAnchorElement>(null);
  // Cards render at most ~460px wide, so WordPress's 1024px copy is plenty (and fast to fetch).
  const imageUrl = wpImageSrc(
    project.acf?.project_image?.url ? project.acf.project_image : project.acf?.project_gallery?.[0],
    1024,
  )?.src;
  const title = project.title?.rendered || project.acf?.project_name;

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty("--rx", `${(-py * 8).toFixed(2)}deg`);
    ref.current.style.setProperty("--ry", `${(px * 10).toFixed(2)}deg`);
    ref.current.style.setProperty("--mx", `${((px + 0.5) * 100).toFixed(1)}%`);
    ref.current.style.setProperty("--my", `${((py + 0.5) * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <Link
      ref={ref}
      href={`/project/${project.slug}`}
      data-card
      draggable={false}
      onDragStart={(e) => e.preventDefault()}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="group/card block shrink-0 w-[78vw] max-w-[320px] sm:max-w-none sm:w-[360px] md:w-[420px] lg:w-[460px] [perspective:1000px]"
    >
      <div
        className="relative transition-transform duration-300 ease-out will-change-transform"
        style={{
          transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Gradient border */}
        <div className="relative rounded-2xl p-px bg-gradient-to-br from-white/15 via-white/5 to-white/10 transition-all duration-500 group-hover/card:from-indigo-500/80 group-hover/card:via-purple-500/40 group-hover/card:to-sky-400/80 group-hover/card:shadow-[0_20px_60px_-15px_rgba(99,102,241,0.45)]">
          <div className="relative aspect-video rounded-[15px] overflow-hidden bg-zinc-900">
            {imageUrl && (
              <Image
                src={imageUrl}
                alt={title}
                fill
                sizes="(min-width: 1024px) 460px, (min-width: 768px) 420px, (min-width: 640px) 360px, 78vw"
                draggable={false}
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/card:scale-[1.06]"
              />
            )}
            {/* Cursor spotlight */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
              style={{
                background:
                  "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.16), transparent 45%)",
              }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-70 md:opacity-0 transition-opacity duration-500 group-hover/card:opacity-100" />
            {/* View pill */}
            <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 flex items-center gap-1.5 rounded-full bg-white text-black px-3.5 py-1.5 text-xs md:text-sm font-semibold transition-all duration-500 md:translate-y-[150%] md:opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100">
              View project <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-start justify-between gap-3">
          <h3 className="min-w-0 font-medium text-base md:text-lg text-white truncate transition-colors group-hover/card:text-indigo-200">
            {title}
          </h3>
          <ArrowUpRight className="w-5 h-5 shrink-0 text-white/30 transition-all duration-300 group-hover/card:text-white group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}

export const ProjectsSection = ({ projects }: ProjectsSectionProps) => {
  // Three copies: we keep the scroll position inside the middle copy so it loops endlessly both ways
  const displayProjects = [...projects, ...projects, ...projects];

  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const ctl = useRef({
    pos: 0,
    pausedUntil: 0,
    hovering: false,
    dragging: false,
    dragMoved: false,
    startX: 0,
    startPos: 0,
  });
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const s = ctl.current;

    // Width of one copy of the cards. Measured only when the track resizes:
    // ResizeObserver callbacks run after layout, so reading scrollWidth there is free.
    // (Reading it every frame right after writing scrollLeft forced a reflow per frame.)
    let w = 0;
    const ro = new ResizeObserver(() => {
      const first = w === 0;
      w = track.scrollWidth / 3;
      if (first) {
        s.pos = w;
        track.scrollLeft = s.pos;
      }
    });
    ro.observe(track);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();

    // Only animate while the carousel is on screen.
    let visible = false;
    const io = new IntersectionObserver(([entry]) => {
      const wasVisible = visible;
      visible = entry.isIntersecting;
      if (visible && !wasVisible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      } else if (!visible) {
        cancelAnimationFrame(raf);
      }
    });

    const tick = (now: number) => {
      if (!visible) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const userActive = s.dragging || s.hovering || now < s.pausedUntil;

      if (!userActive && !reduced) {
        s.pos += AUTO_SPEED * dt;
        track.scrollLeft = s.pos;
      } else if (!s.dragging) {
        s.pos = track.scrollLeft; // follow manual scrolling (wheel, swipe, arrows)
      }

      // Endless loop: jump by one full set when leaving the middle copy (visually identical)
      if (w > 0) {
        let shift = 0;
        if (s.pos >= w * 2) shift = -w;
        else if (s.pos < w * 0.5) shift = w;
        if (shift) {
          s.pos += shift;
          s.startPos += shift;
          track.scrollLeft = s.pos;
        }
        if (progressRef.current) {
          const frac = (((s.pos - w) % w) + w) % w / w;
          progressRef.current.style.transform = `scaleX(${Math.max(frac, 0.02)})`;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    io.observe(track);

    const pauseFor = (ms: number) => {
      s.pausedUntil = performance.now() + ms;
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) pauseFor(2500);
    };
    const onTouch = () => pauseFor(3000);

    track.addEventListener("wheel", onWheel, { passive: true });
    track.addEventListener("touchstart", onTouch, { passive: true });
    track.addEventListener("touchmove", onTouch, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      track.removeEventListener("wheel", onWheel);
      track.removeEventListener("touchstart", onTouch);
      track.removeEventListener("touchmove", onTouch);
    };
  }, [projects.length]);

  // Mouse drag-to-scroll (touch uses native swipe)
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !trackRef.current) return;
    const s = ctl.current;
    const track = trackRef.current;
    s.dragging = true;
    s.dragMoved = false;
    s.startX = e.clientX;
    s.startPos = track.scrollLeft;

    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - s.startX;
      if (!s.dragMoved && Math.abs(dx) > 5) {
        s.dragMoved = true;
        setIsDragging(true);
      }
      s.pos = s.startPos - dx;
      track.scrollLeft = s.pos;
    };
    const up = () => {
      s.dragging = false;
      s.pausedUntil = performance.now() + 1500;
      setIsDragging(false);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  // Don't open a project when the user was dragging
  const onClickCapture = (e: React.MouseEvent) => {
    if (ctl.current.dragMoved) {
      e.preventDefault();
      e.stopPropagation();
      ctl.current.dragMoved = false;
    }
  };

  const step = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-card]");
    ctl.current.pausedUntil = performance.now() + 3500;
    track.scrollBy({
      left: dir * ((card?.offsetWidth ?? 400) + GAP),
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-black text-white py-16 md:py-24 overflow-hidden relative flex flex-col justify-center lg:min-h-[90vh]">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute top-1/2 left-1/4 w-[50vw] h-[30vw] -translate-y-1/2 rounded-full bg-indigo-600/10 blur-[120px] animate-blob" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[40vw] h-[25vw] rounded-full bg-purple-600/10 blur-[120px] animate-blob-slow" />

      <div className="relative max-w-350 mx-auto w-full px-6 lg:px-12 mb-8 md:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div className="flex flex-col gap-3 md:gap-4 max-w-4xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-[2rem] leading-tight sm:text-5xl md:text-6xl font-medium tracking-tight"
          >
            Live Projects &amp;{" "}
            <span className="text-gradient-animated">Client Websites</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-base sm:text-lg md:text-xl text-gray-400 font-light leading-relaxed max-w-3xl"
          >
            Explore selected websites, brands, and digital platforms developed
            or supported by ZenonTec across Sri Lanka, UAE, and international
            markets.
          </motion.p>
        </div>

        {/* Arrow controls */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            onClick={() => step(-1)}
            aria-label="Previous projects"
            className="w-12 h-12 rounded-full border border-white/15 bg-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => step(1)}
            aria-label="Next projects"
            className="w-12 h-12 rounded-full border border-white/15 bg-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onClickCapture={onClickCapture}
        onMouseEnter={() => (ctl.current.hovering = true)}
        onMouseLeave={() => (ctl.current.hovering = false)}
        className={`relative flex overflow-x-auto hide-scrollbar py-6 px-6 lg:px-12 select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          gap: GAP,
          maskImage:
            "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
        }}
      >
        {displayProjects.map((project, idx) => (
          <ProjectCard key={`${project.id}-${idx}`} project={project} />
        ))}
      </div>

      {/* Footer row: see all + progress */}
      <div className="relative max-w-350 mx-auto w-full px-6 lg:px-12 mt-6 md:mt-8 flex items-center justify-between gap-6">
        <Link
          href="/work"
          className="group flex items-center gap-3 text-white border-b border-white pb-1 w-fit hover:opacity-70 transition-opacity shrink-0"
        >
          <span className="text-base md:text-lg">See all</span>
          <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-2 transition-transform" />
        </Link>

        <div className="flex items-center gap-4 flex-1 max-w-md">
          <span className="hidden sm:flex items-center gap-1.5 text-xs text-white/60 whitespace-nowrap">
            <Hand className="w-3.5 h-3.5" /> Drag or swipe
          </span>
          <div className="h-[2px] flex-1 rounded-full bg-white/10 overflow-hidden">
            <div
              ref={progressRef}
              className="h-full w-full origin-left bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-400"
              style={{ transform: "scaleX(0.02)" }}
            />
          </div>
          {/* Mobile arrows */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => step(-1)}
              aria-label="Previous projects"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center active:bg-white active:text-black"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => step(1)}
              aria-label="Next projects"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center active:bg-white active:text-black"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
