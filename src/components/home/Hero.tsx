'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type * as THREE from 'three';
import { AcfHeroSectionItem } from '@/lib/types';
import { Button } from '@/components/ui/button';

interface HeroProps {
    heroData: AcfHeroSectionItem;
}

function generateSphere(count: number, radius: number) {
    const points = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        const r = radius * Math.cbrt(Math.random());
        const theta = Math.random() * 2 * Math.PI;
        const phi = Math.acos(2 * Math.random() - 1);
        points[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        points[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        points[i * 3 + 2] = r * Math.cos(phi);
    }
    return points;
}

function StarField({ count }: { count: number }) {
    const ref = useRef<THREE.Points>(null);
    const group = useRef<THREE.Group>(null);
    const [sphere] = useState(() => generateSphere(count, 1.5));

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 10;
            ref.current.rotation.y -= delta / 15;
        }
        // Gently tilt the whole field toward the pointer
        if (group.current) {
            group.current.rotation.x += (state.pointer.y * 0.15 - group.current.rotation.x) * 0.05;
            group.current.rotation.y += (state.pointer.x * 0.15 - group.current.rotation.y) * 0.05;
        }
    });

    return (
        <group ref={group}>
            <group rotation={[0, 0, Math.PI / 4]}>
                <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
                    <PointMaterial
                        transparent
                        color="#7c74ff"
                        size={0.005}
                        sizeAttenuation
                        depthWrite={false}
                    />
                </Points>
            </group>
        </group>
    );
}

export function Hero({ heroData }: HeroProps) {
    const containerRef = useRef<HTMLElement>(null);
    // Lighter particle field on phones for smooth scrolling (only used client-side inside <Canvas>)
    const [starCount] = useState(() =>
        typeof window !== 'undefined' && window.innerWidth < 768 ? 2200 : 5000,
    );

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start'],
    });
    const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
    const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.timeline().from('.hero-text-element', {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: 'power3.out',
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const title = heroData.main_title || 'Design better Build faster';

    return (
        <section
            ref={containerRef}
            className="relative w-full min-h-[100svh] bg-black flex items-center justify-center overflow-hidden"
        >
            {/* Animated colour glows */}
            <div className="pointer-events-none absolute inset-0 z-0">
                <div className="absolute top-[10%] left-[-10%] w-[70vw] h-[70vw] md:w-[40vw] md:h-[40vw] rounded-full bg-indigo-600/20 blur-[100px] animate-blob" />
                <div className="absolute bottom-[0%] right-[-10%] w-[70vw] h-[70vw] md:w-[38vw] md:h-[38vw] rounded-full bg-purple-600/15 blur-[110px] animate-blob-slow" />
                <div className="absolute inset-0 bg-grid-fade" />
            </div>

            {/* 3D Background */}
            <motion.div className="absolute inset-0 z-0 opacity-70" style={{ scale: bgScale }}>
                <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 1.5]}>
                    <StarField count={starCount} />
                </Canvas>
            </motion.div>

            {/* Content */}
            <motion.div
                style={{ y: contentY, opacity: contentOpacity }}
                className="relative z-10 container mx-auto px-5 sm:px-6 text-center max-w-4xl pt-24 pb-24 md:pt-20"
            >
                <h1 className="text-[2.15rem] leading-[1.1] sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white mb-5 md:mb-6 md:leading-tight mx-auto">
                    <span className="hero-text-element inline-block text-gradient-animated">{title}</span>
                </h1>

                <p className="hero-text-element text-[15px] sm:text-lg md:text-xl text-gray-400 mb-8 md:mb-10 max-w-2xl mx-auto leading-relaxed">
                    {heroData.sub_hero_title}
                </p>

                <div className="hero-text-element flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-sm sm:max-w-none mx-auto">
                    <a href="https://wa.me/94775053300" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                        <Button className="btn-shine group w-full sm:w-auto bg-white text-black hover:bg-white/90 rounded-full px-8 py-6 text-base font-semibold min-w-[140px] shadow-[0_0_40px_rgba(129,140,248,0.35)]">
                            {heroData['button_-start']}
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </a>
                    <Link href="/work" className="w-full sm:w-auto">
                        <Button className="w-full sm:w-auto bg-white/10 text-white hover:bg-white/20 rounded-full px-8 py-6 text-base font-normal border border-white/20 backdrop-blur-sm min-w-[180px]">
                            {heroData.button_expert_}
                        </Button>
                    </Link>
                </div>
            </motion.div>

            {/* Scroll cue */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 1 }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/40 pointer-events-none"
            >
                <span className="hidden sm:block">Scroll</span>
                <div className="w-5 h-8 rounded-full border border-white/25 flex justify-center pt-1.5">
                    <motion.span
                        className="w-1 h-1.5 rounded-full bg-white/70"
                        animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                    />
                </div>
            </motion.div>

            {/* Gradient Overlay for better text readability */}
            <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/30 via-transparent to-black pointer-events-none" />
        </section>
    );
}
