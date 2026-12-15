"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { preloadCityHdr } from "./cityHdr";
import { motion as framerMotion } from "framer-motion";
import { LazyMount } from "@/components/ui/LazyMount";

const loadShortScene = () => import("./ShortScene");
const preloadShortScene = () => Promise.all([loadShortScene(), preloadCityHdr()]);
const ShortScene = dynamic(loadShortScene, { ssr: false });

interface ShortSectionProps {
  title?: string; // from acf.short_section_title
  description?: string; // from acf.short_section_description
  ctaButtonText?: string; // from acf.button_sub
}

export const ShortSection = ({
  title,
  description,
  ctaButtonText,
}: ShortSectionProps) => {
  // Use the title as-is (one line) without splitting it
  const displayTitle = title || "Design smart | Deliver fast";

  return (
    <section className="relative bg-black text-white py-24 md:py-48 overflow-hidden min-h-[60vh] md:min-h-[70vh] flex flex-col items-center justify-center">
      {/* 3D Generative Background Scene */}
      <div className="absolute inset-0 z-0 opacity-80 pointer-events-none">
        <LazyMount preload={preloadShortScene}>
          <ShortScene />
        </LazyMount>
      </div>

      {/* Text and CTAs Overlay */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 pointer-events-auto max-w-4xl mx-auto">
        <framerMotion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-6 leading-tight text-balance px-2 text-gradient-animated"
          style={{ textShadow: "0px 4px 20px rgba(0, 0, 0, 0.9)" }}
        >
          {displayTitle}
        </framerMotion.h2>

        {description && (
          <framerMotion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-gray-300 text-sm md:text-base font-light mb-10 max-w-2xl leading-relaxed px-4"
            style={{ textShadow: "0px 2px 10px rgba(0, 0, 0, 0.9)" }}
            dangerouslySetInnerHTML={{ __html: description }}
          />
        )}

        <framerMotion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto px-4"
        >
          <Link
            href="/work"
            className="btn-shine w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors text-sm border border-transparent text-center shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            Start for work
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-zinc-900/80 text-white font-semibold hover:bg-zinc-800 transition-colors text-sm backdrop-blur-md border border-white/20 text-center shadow-[0_0_20px_rgba(0,0,0,0.5)]"
          >
            {ctaButtonText || "Book a Free Consultation"}
          </Link>
        </framerMotion.div>
      </div>

      {/* Bottom Gradient Fade explicitly meant for bridging seamlessly into whatever footer component comes next */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none" />
    </section>
  );
};
