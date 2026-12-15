'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { LazyMount } from "@/components/ui/LazyMount";
import { motion } from 'framer-motion';

const AboutScene = dynamic(() => import("./AboutScene"), { ssr: false });

interface AboutHeroProps {
    mainTitle: string;
    sectionTitle: string;
    smallDescription: string;
}

export const AboutHero = ({ mainTitle, sectionTitle, smallDescription }: AboutHeroProps) => {
    return (
        <div className="relative w-full min-h-[85svh] md:min-h-[500px] md:h-[60vh] md:max-h-[800px] bg-black overflow-hidden flex items-center justify-center border-b border-white/5 pt-24 pb-16 md:py-0">
            {/* 3D Canvas Background STRICTLY PURE BLACK */}
            <div className="absolute inset-0 z-0 bg-black">
                <LazyMount>
                  <AboutScene />
                </LazyMount>
            </div>

            {/* Content Overlay */}
            {/* pointer-events-none ensures we don't block mouse movements intended for the 3D synapse layer */}
            <div className="relative z-20 flex flex-col items-center justify-center text-center px-5 sm:px-6 md:mt-16 max-w-5xl mx-auto pointer-events-none">
                <span
                    className="hero-reveal [animation-delay:0ms] text-xs sm:text-sm md:text-base font-medium tracking-widest text-gray-300 uppercase mb-4 md:mb-6"
                >
                    {mainTitle}
                </span>

                <h1
                    className="hero-reveal [animation-delay:200ms] text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6 md:mb-8 leading-[1.1] text-gradient-animated"
                >
                    {sectionTitle}
                </h1>

                <p
                    className="hero-reveal [animation-delay:400ms] text-base md:text-lg lg:text-xl text-gray-400 font-light max-w-3xl leading-relaxed"
                >
                    {smallDescription}
                </p>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 hidden md:flex pointer-events-none"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent relative overflow-hidden">
                    <motion.div
                        className="w-full h-1/2 bg-white"
                        animate={{ y: ['-100%', '200%'] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    />
                </div>
            </motion.div>
        </div>
    );
};
