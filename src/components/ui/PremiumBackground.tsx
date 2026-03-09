'use client';

import { motion } from 'framer-motion';
import React, { useEffect, useState } from 'react';

export const PremiumBackground = () => {
    const [mounted, setMounted] = useState(false);

    const [dots, setDots] = useState<{ x: string; y: string; duration: number }[]>([]);

    useEffect(() => {
        setMounted(true);
        setDots([...Array(6)].map(() => ({
            x: Math.random() * 100 + "%",
            y: Math.random() * 100 + "%",
            duration: 10 + Math.random() * 10
        })));
    }, []);

    if (!mounted) return null;
    return (
        <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none bg-background">
            {/* Soft Moving Light Rays */}
            <motion.div
                animate={{
                    opacity: [0.1, 0.3, 0.1],
                    rotate: [0, 45, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute -top-[10%] -left-[10%] w-[120%] h-[70%] bg-gradient-to-br from-primary/10 via-transparent to-secondary/5 blur-[100px]"
            />

            <motion.div
                animate={{
                    opacity: [0.05, 0.15, 0.05],
                    x: [0, 100, 0],
                    y: [0, -50, 0],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute bottom-0 right-0 w-[80%] h-[60%] bg-gradient-to-tl from-secondary/20 via-transparent to-primary/5 blur-[120px]"
            />

            {/* Subtle Noise/Grain Overlay */}
            <div className="absolute inset-0 opacity-[0.4] mix-blend-overlay pointer-events-none">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-20">
                    <filter id="noiseFilter">
                        <feTurbulence
                            type="fractalNoise"
                            baseFrequency="0.65"
                            numOctaves="3"
                            stitchTiles="stitch" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#noiseFilter)" />
                </svg>
            </div>

            {/* Elegant Floating Dots */}
            {dots.map((dot, i) => (
                <motion.div
                    key={i}
                    initial={{
                        x: dot.x,
                        y: dot.y,
                        opacity: 0
                    }}
                    animate={{
                        y: [null, "-20%"],
                        opacity: [0, 0.2, 0]
                    }}
                    transition={{
                        duration: dot.duration,
                        repeat: Infinity,
                        delay: i * 2,
                        ease: "linear"
                    }}
                    className="absolute w-1 h-1 bg-primary rounded-full blur-[1px]"
                />
            ))}
        </div>
    );
};
