'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/utils/gsap';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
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
                    src="/product.jpeg"
                    alt="Luxury Retail Interior"
                    fill
                    className="object-cover"
                    priority
                />
            </div>

            {/* Content Overlay */}
            <div ref={contentRef} className="container mx-auto px-6 text-center z-10">
                <div className="space-y-8 max-w-4xl mx-auto">
                    <div className="inline-block px-6 py-2 bg-primary/20 backdrop-blur-md text-primary border border-primary/30 rounded-full text-xs font-bold tracking-[0.3em] uppercase">
                        New Collection 2024
                    </div>
                    <h1 className="text-6xl md:text-9xl font-bold leading-tight tracking-tighter text-white">
                        Elevate Your <br />
                        <span className="brand-text text-primary italic">
                            Lifestyle
                        </span>
                    </h1>
                    <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto font-medium">
                        Discover our curated selection of premium essentials designed to enhance your everyday living.
                    </p>
                    <div className="flex flex-wrap gap-6 justify-center pt-8">
                        <Link
                            href="/shop"
                            className="px-10 py-5 bg-primary text-background rounded-full font-bold hover:bg-white hover:text-accent transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-primary/40"
                        >
                            Explore Collection
                        </Link>
                        <Link
                            href="/about"
                            className="px-10 py-5 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full font-bold hover:bg-white hover:text-accent transition-all"
                        >
                            Our Story
                        </Link>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/40">Scroll</span>
                <div className="w-px h-16 bg-gradient-to-b from-primary to-transparent"></div>
            </div>
        </section>
    );
}
