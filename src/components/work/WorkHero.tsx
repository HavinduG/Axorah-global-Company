"use client";

import React from "react";
import dynamic from "next/dynamic";
import { LazyMount } from "@/components/ui/LazyMount";
import { motion } from "framer-motion";

const WorkScene = dynamic(() => import("./WorkScene"), { ssr: false });

interface WorkHeroProps {
  title: string;
  description: string;
}

export const WorkHero = ({ title, description }: WorkHeroProps) => {
  return (
    <div className="relative w-full min-h-[90svh] bg-black overflow-hidden flex items-center justify-center pt-20 md:pt-24 pb-10 md:pb-12">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <LazyMount>
          <WorkScene />
        </LazyMount>
      </div>

      {/* Gradient Overlay for better contrast on cards */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black z-10 pointer-events-none" />

      {/* Content Overlay - Bento Box Layout */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 mt-8 md:mt-12 mb-8 md:mb-12">
        {/* Main Hero Card */}
        <div
          className="hero-reveal [animation-delay:0ms] md:col-span-8 p-6 sm:p-10 md:p-14 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md relative overflow-hidden group flex flex-col justify-end min-h-[320px] md:min-h-[400px]"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

          <span className="text-sm md:text-base font-medium tracking-widest text-gray-300 uppercase mb-4 block">
            Our Portfolio
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter mb-4 md:mb-6 leading-[1.1] text-gradient-animated">
            {title}
          </h1>
          <p className="text-base sm:text-xl md:text-2xl text-gray-400 font-light max-w-2xl leading-relaxed">
            {description}
          </p>
        </div>

        {/* Right Side Stats / Small Cards */}
        <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-6">
          <div
            className="hero-reveal [animation-delay:100ms] p-5 sm:p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md flex flex-col justify-center items-start relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-bl from-indigo-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <span className="text-4xl sm:text-5xl font-bold text-white mb-2">25+</span>
            <span className="text-sm sm:text-base text-gray-400 font-medium tracking-wide">
              Clients Supported
            </span>
          </div>

          <div
            className="hero-reveal [animation-delay:200ms] p-5 sm:p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md flex flex-col justify-center items-start relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <span className="text-4xl sm:text-5xl font-bold text-white mb-2">10+</span>
            <span className="text-sm sm:text-base text-gray-400 font-medium tracking-wide">
              Featured Projects
            </span>
          </div>

          <div
            className="hero-reveal [animation-delay:300ms] p-5 sm:p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md flex flex-col justify-center items-start col-span-2 md:col-span-1 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <h3 className="text-xl font-bold text-white mb-2">
              Built for Real Business Growth
            </h3>
            <p className="text-gray-400 text-sm">
              We design, build, and market digital solutions that help
              businesses improve visibility, generate quality inquiries, and
              convert online audiences into real customers.
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 hidden md:flex"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent relative overflow-hidden">
          <motion.div
            className="w-full h-1/2 bg-white"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </div>
  );
};
