'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap, useGSAP } from '@/utils/gsap';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
    const [mounted, setMounted] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const router = useRouter();

    useEffect(() => {
        setMounted(true);
    }, []);

    const heroRef = useRef(null);
    const contentRef = useRef(null);
    const imageRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            defaults: { ease: 'power4.out', duration: 1.5 }
        });

        // Initialize states
        gsap.set(contentRef.current, { opacity: 0, y: 50 });
        gsap.set(imageRef.current, { scale: 1.1, filter: 'brightness(0.3)' });

        tl.to(imageRef.current, {
            scale: 1,
            filter: 'brightness(0.5)',
            duration: 2.5,
        })
            .to(contentRef.current, {
                opacity: 1,
                y: 0,
            }, "-=2");
    }, { scope: heroRef });

    return (
        <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-accent pt-20">
            {/* Full Width Background Image Overlay for Contrast */}
            <div className="absolute inset-0 z-[2] bg-black/40" />
            <div className="absolute inset-x-0 top-0 h-40 z-[2] bg-gradient-to-b from-black/60 to-transparent" />

            {/* Full Width Background Image */}
            <div ref={imageRef} className="absolute inset-0 z-0 w-full h-full">
                <Image
                    src="/images/product.jpeg"
                    alt="Authentic Nilgiri Landscape"
                    fill
                    className="object-cover"
                    priority
                />
            </div>

            {/* Floating Atmospheric Particles */}
            {mounted && (
                <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
                    {[...Array(10)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                y: [0, -100, 0],
                                x: [0, Math.random() * 50 - 25, 0],
                                opacity: [0, 0.3, 0],
                            }}
                            transition={{
                                duration: 10 + Math.random() * 10,
                                repeat: Infinity,
                                delay: Math.random() * 10,
                                ease: "easeInOut"
                            }}
                            className="absolute w-1 h-1 bg-primary/40 rounded-full blur-[1px]"
                            style={{
                                left: Math.random() * 100 + "%",
                                top: Math.random() * 100 + "%",
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Content Overlay */}
            <div ref={contentRef} className="container mx-auto px-6 text-center z-10">
                <div className="space-y-8 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="inline-block px-8 py-2 bg-primary/10 backdrop-blur-md text-primary border border-primary/20 rounded-full text-[10px] font-bold tracking-[0.4em] uppercase"
                    >
                        The Sagar Nilgiri Products
                    </motion.div>
                    <h1 className="text-6xl md:text-[8rem] font-bold leading-[0.9] tracking-tighter text-white drop-shadow-2xl">
                        Mountain <br />
                        <span className="brand-text text-primary italic relative">
                            Purity
                        </span>
                    </h1>
                    <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto font-medium leading-relaxed">
                        Authentic mountain treasures directly from Ooty. <br className="hidden md:block" /> Fine oils, spices, and premium chocolates since 1967.
                    </p>
                    <div className="flex flex-wrap gap-6 justify-center pt-8">
                        <Link
                            href="/shop"
                            className="group relative px-12 py-5 bg-primary text-background rounded-full font-bold overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95 shadow-2xl shadow-primary/40"
                        >
                            <span className="relative z-10">Explore Products</span>
                            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                        </Link>
                        <Link
                            href="/about"
                            className="px-12 py-5 bg-white/5 backdrop-blur-md text-white border border-white/20 rounded-full font-bold hover:bg-white hover:text-accent transition-all duration-500"
                        >
                            Our Story
                        </Link>
                    </div>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 1 }}
                        className="w-full max-w-2xl mx-auto mt-8 md:mt-12 px-4"
                    >
                        <form 
                            onSubmit={(e) => {
                                e.preventDefault();
                                if(searchQuery.trim()) {
                                    router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
                                }
                            }}
                            className="relative flex flex-col md:flex-row items-center w-full md:h-16 rounded-3xl md:rounded-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl overflow-hidden focus-within:border-primary/50 focus-within:bg-white/20 transition-all duration-500"
                        >
                            <div className="flex items-center w-full h-14 md:h-full">
                                <div className="pl-6 pr-4 text-white/50">
                                    <Search className="w-5 h-5 md:w-6 md:h-6" />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full h-full bg-transparent outline-none text-white text-base md:text-lg placeholder:text-white/40 font-medium"
                                />
                            </div>
                            <button 
                                type="submit"
                                className="w-full md:w-auto h-12 md:h-full px-8 bg-primary text-background font-bold uppercase tracking-widest text-xs md:text-sm hover:bg-white transition-all duration-500 focus:outline-none"
                            >
                                Search
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

