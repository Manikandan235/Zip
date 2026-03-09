'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/utils/gsap';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/db/schema';
import { motion } from 'framer-motion';

interface HorizontalTickerProps {
    products: Product[];
}

import { Droplets, Leaf, Coffee, Sparkles } from 'lucide-react';

export default function HorizontalTicker({ products }: HorizontalTickerProps) {
    const tickerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (!contentRef.current) return;

        const content = contentRef.current;

        const loop = gsap.to(content, {
            xPercent: -33.33,
            duration: 40,
            repeat: -1,
            ease: "none",
        });

        content.addEventListener('mouseenter', () => loop.pause());
        content.addEventListener('mouseleave', () => loop.play());

    }, { scope: tickerRef });

    const items = [
        { name: 'Aromatherapy Oil', icon: Droplets, color: 'text-purple-500', bg: 'bg-purple-500/10' },
        { name: 'Essential Oil', icon: Leaf, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
        { name: 'Homemade Chocolate', icon: Sparkles, color: 'text-rose-500', bg: 'bg-rose-500/10' },
        { name: 'Nilgiri Spice', icon: Sparkles, color: 'text-orange-500', bg: 'bg-orange-500/10' },
        { name: 'Tea & Coffee', icon: Coffee, color: 'text-amber-700', bg: 'bg-amber-700/10' },
    ];

    const displayItems = [...items, ...items, ...items];

    return (
        <section ref={tickerRef} className="py-3 bg-[#FDFBF7] overflow-hidden border-y border-primary/5 relative">
            {/* Subtle Texture Layer */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />

            <div className="flex items-center relative z-10">
                <div
                    ref={contentRef}
                    className="flex gap-10 md:gap-16 whitespace-nowrap px-10 items-center w-max"
                >
                    {displayItems.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={idx}
                                className="flex items-center gap-6 group"
                            >
                                <motion.div
                                    whileHover={{ y: -1 }}
                                    className="flex items-center gap-4 px-4 py-1.5 rounded-xl transition-all duration-500 hover:bg-white hover:shadow-md hover:shadow-primary/5 border border-transparent hover:border-primary/10"
                                >
                                    <div className="relative">
                                        <div className={`absolute inset-0 ${item.bg} blur-md rounded-full scale-0 group-hover:scale-125 transition-transform duration-500`} />
                                        <Icon className={`w-4 h-4 text-accent/20 group-hover:${item.color} relative z-10 transition-colors duration-500`} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className={`text-xl md:text-2xl font-bold tracking-tighter text-accent/40 group-hover:${item.color} transition-all duration-500 uppercase leading-none`}>
                                            {item.name}
                                        </span>
                                    </div>
                                </motion.div>
                                <span className="text-primary/10 text-2xl font-light scale-y-110">/</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

