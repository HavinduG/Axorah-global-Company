"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Some browsers have WebGL off (blocked or crashed GPU); three.js throws there.
let webgl: boolean | undefined;
function hasWebGL() {
  if (webgl === undefined) {
    const gl = document.createElement("canvas").getContext("webgl2");
    webgl = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return webgl;
}

/**
 * Renders `children` only once the placeholder is about one screen away from the
 * viewport. Use it around heavy client-only widgets such as WebGL canvases so their
 * JS and GPU work never block the initial load. Renders nothing if WebGL is unavailable.
 *
 * `preload` (e.g. `() => import("./MyScene")`) downloads the widget's code in the
 * background once the page has loaded, so it's ready by the time it scrolls into view.
 */
export function LazyMount({
  children,
  rootMargin = "100% 0px",
  className = "absolute inset-0",
  preload,
  afterInteraction = false,
}: {
  children: ReactNode;
  rootMargin?: string;
  className?: string;
  preload?: () => Promise<unknown>;
  /**
   * Mount on the visitor's first interaction, or 1.5s after the page becomes interactive.
   * For decorative above-the-fold scenes: keeps three.js out of the page load.
   */
  afterInteraction?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  // Warm the code chunk on the visitor's first interaction (scroll, touch, key, mouse).
  // Visitors interact long before they reach below-the-fold scenes, but the work
  // (download + evaluating three.js) stays out of the initial page load.
  useEffect(() => {
    if (!preload) return;
    const events = [
      "scroll",
      "wheel",
      "touchstart",
      "pointerdown",
      "keydown",
    ] as const;
    let done = false;
    const run = () => {
      if (done) return;
      done = true;
      events.forEach((e) => window.removeEventListener(e, run));
      void preload().catch(() => {});
    };
    events.forEach((e) =>
      window.addEventListener(e, run, { passive: true, once: true }),
    );
    return () => events.forEach((e) => window.removeEventListener(e, run));
  }, [preload]);

  useEffect(() => {
    const el = ref.current;
    if (!el || show) return;
    let idleId: number | undefined;
    let io: IntersectionObserver | undefined;
    const start = () => {
      io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          io?.disconnect();
          const ric =
            window.requestIdleCallback ??
            ((cb: () => void) => window.setTimeout(cb, 1));
          idleId = ric(() => setShow(hasWebGL()), {
            timeout: 200,
          } as IdleRequestOptions) as number;
        },
        { rootMargin },
      );
      io.observe(el);
    };
    const events = [
      "pointermove",
      "pointerdown",
      "scroll",
      "wheel",
      "touchstart",
      "keydown",
    ] as const;
    let started = false;
    const begin = () => {
      if (started) return;
      started = true;
      events.forEach((e) => window.removeEventListener(e, begin));
      start();
    };
    let timer: number | undefined;
    if (afterInteraction) {
      events.forEach((e) =>
        window.addEventListener(e, begin, { passive: true }),
      );
      timer = window.setTimeout(begin, 1500);
    } else begin();
    return () => {
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, begin));
      io?.disconnect();
      if (idleId !== undefined)
        (window.cancelIdleCallback ?? window.clearTimeout)(idleId);
    };
  }, [rootMargin, show, afterInteraction]);

  return (
    <div ref={ref} className={className}>
      {show ? (
        <div className="lazy-fade-in absolute inset-0">{children}</div>
      ) : null}
    </div>
  );
}
