"use client";

import React from "react";
import dynamic from "next/dynamic";
import { LazyMount } from "@/components/ui/LazyMount";
import { motion } from "framer-motion";

const CapabilitiesScene = dynamic(() => import("./CapabilitiesScene"), { ssr: false });

export const CapabilitiesHero = ({
  sectionTitle,
  sectionDescription,
}: {
  sectionTitle?: string;
  sectionDescription?: string;
}) => {
  return (
    <div className="relative w-full min-h-[70svh] md:min-h-100 md:h-[50vh] md:max-h-150 pt-24 pb-14 md:py-0 overflow-hidden flex items-center justify-center border-b border-white/5 bg-black">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <LazyMount>
          <CapabilitiesScene />
        </LazyMount>
      </div>

      {/* Gradient Overlay for better text readability */}
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent z-10 pointer-events-none" />

      {/* Content Overlay */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center px-5 sm:px-6 md:mt-16 max-w-5xl mx-auto pointer-events-none">
        <h1
          className="hero-reveal [animation-delay:200ms] text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-5 md:mb-6 leading-[1.1] text-gradient-animated"
        >
          {sectionTitle || "Our Capabilities"}
        </h1>

        <div
          className="hero-reveal [animation-delay:400ms] text-[15px] sm:text-base md:text-lg lg:text-xl text-[#a1a1aa] max-w-3xl font-light leading-relaxed prose prose-invert prose-p:my-2"
          dangerouslySetInnerHTML={{
            __html:
              sectionDescription ||
              "<p>We deliver comprehensive digital solutions to help your business grow, innovate, and succeed in the modern landscape.</p>",
          }}
        />
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2"
      >
        <div className="w-px h-12 bg-linear-to-b from-white/30 to-transparent relative overflow-hidden">
          <motion.div
            className="w-full h-1/2 bg-white/60"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </div>
  );
};
