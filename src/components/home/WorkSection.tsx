"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { AcfWorkTab } from "@/lib/types";
import { AcfMedia } from "@/components/ui/AcfMedia";

const AUTO_SLIDE_INTERVAL = 6000; // 6 seconds

interface WorkSectionProps {
    workMainTitle: string;
    worksTabs: AcfWorkTab[];
}

export const WorkSection = ({ workMainTitle, worksTabs }: WorkSectionProps) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-slide functionality
    useEffect(() => {
        if (!worksTabs || worksTabs.length === 0) return;

        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % worksTabs.length);
        }, AUTO_SLIDE_INTERVAL);

        return () => clearInterval(timer);
    }, [worksTabs]);

    if (!worksTabs || worksTabs.length === 0) return null;


    const handleDotClick = (index: number) => {
        setCurrentIndex(index);
    };

    return (
        <section className="bg-black text-white py-16 md:py-24 px-6 lg:px-20 overflow-hidden relative lg:min-h-screen flex items-center">
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 lg:gap-24 items-center">

                {/* Left Content: Description & Icon */}
                <div className="flex flex-col justify-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="mb-6 md:mb-8"
                    >
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-2">
                            {workMainTitle}
                        </h2>
                    </motion.div>

                    {/* Animate text content content change */}
                    {/* All slides share one grid cell: the box is as tall as the tallest slide, so no jumps or empty gaps */}
                    <div className="grid">
                        {worksTabs.map((work, idx) => {
                            const isActive = idx === currentIndex;
                            return (
                            <motion.div
                                key={idx}
                                initial={false}
                                animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : -20 }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="w-full [grid-area:1/1]"
                                style={{ pointerEvents: isActive ? "auto" : "none" }}
                                aria-hidden={!isActive}
                            >
                                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 md:p-8 backdrop-blur-sm shadow-xl h-full relative overflow-hidden">
                                    <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-indigo-500/15 blur-3xl" />
                                    <div className="w-12 h-12 mb-6 bg-white/10 rounded-full flex items-center justify-center p-2.5">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <imgloading="lazy"decoding="async"
                                            src={work.icon_image?.url}
                                            alt={work.icon_image?.alt || ""}
                                            className="w-full h-full object-contain filter invert"
                                        />
                                    </div>

                                    <div
                                        className="relative prose prose-invert prose-sm sm:prose-base lg:prose-lg max-w-none text-gray-300 leading-relaxed"
                                        dangerouslySetInnerHTML={{ __html: work.work_description }}
                                    />
                                </div>
                            </motion.div>
                            );
                        })}
                    </div>

                    {/* Navigation Dots */}
                    <div className="flex gap-3 mt-6 md:mt-8">
                        {worksTabs.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleDotClick(idx)}
                                className={cn(
                                    "w-3 h-3 rounded-full transition-all duration-300",
                                    currentIndex === idx
                                        ? "bg-white w-8"
                                        : "bg-white/20 hover:bg-white/40"
                                )}
                                aria-label={`Go to slide ${idx + 1}`}
                            />
                        ))}
                    </div>

                </div>


                {/* Right Content: Video Only */}
                <div className="relative aspect-[4/3] sm:aspect-video lg:aspect-auto lg:h-[600px] w-full flex items-center justify-center">
                    {worksTabs.map((work, idx) => {
                        const isActive = currentIndex === idx;
                        return (
                            <motion.div
                                key={`video-container-${idx}`}
                                initial={false}
                                animate={{
                                    opacity: isActive ? 1 : 0,
                                    scale: isActive ? 1 : 0.95,
                                    zIndex: isActive ? 10 : 0
                                }}
                                transition={{ duration: 0.7, ease: "easeOut" }}
                                className="absolute inset-0 w-full h-full"
                                style={{ pointerEvents: isActive ? 'auto' : 'none' }}
                            >
                                {/* Main Card */}
                                <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
                                    {/* Image or Video (only the active slide plays) */}
                                    <AcfMedia
                                        media={work.project_short_video}
                                        active={isActive}
                                        sizes="(min-width: 1024px) 50vw, 100vw"
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
};
