'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
    const heroRef = useRef(null);
    const textRef = useRef(null);
    const imageRef = useRef(null);

    useEffect(() => {
        // Fallback: Ensure content is visible if animation fails
        const timer = setTimeout(() => {
            if (textRef.current) gsap.set(textRef.current, { opacity: 1, y: 0 });
            if (imageRef.current) gsap.set(imageRef.current, { opacity: 1, x: 0 });
        }, 3000);

        const tl = gsap.timeline({
            defaults: { ease: 'power3.out', duration: 1 }
        });

        // Use .set to ensure immediate state before animation
        gsap.set([textRef.current, imageRef.current], { opacity: 0 });

        tl.fromTo(textRef.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1 }
        )
            .fromTo(imageRef.current,
                { x: 50, opacity: 0 },
                { x: 0, opacity: 1 },
                '-=0.7'
            );

        return () => clearTimeout(timer);
    }, []);

    return (
        <section ref={heroRef} className="relative min-h-[90vh] flex items-center pt-16 bg-background overflow-hidden">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div ref={textRef} className="space-y-8 z-10 opacity-0 text-center md:text-left flex flex-col items-center md:items-start">
                    <div className="inline-block px-4 py-2 bg-secondary text-accent rounded-full text-xs font-bold tracking-widest uppercase">
                        New Collection 2024
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight text-accent">
                        Elevate Your <br />
                        <span className="brand-text text-primary italic">
                            Lifestyle
                        </span>
                    </h1>
                    <p className="text-xl text-accent/70 max-w-lg">
                        Discover our curated selection of premium essentials designed to enhance your everyday living.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link
                            href="/shop"
                            className="px-8 py-4 bg-primary text-background rounded-full font-bold hover:bg-accent hover:text-background transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20"
                        >
                            Shop Now
                        </Link>
                        <Link
                            href="/about"
                            className="px-8 py-4 bg-background text-accent border border-secondary rounded-full font-bold hover:bg-secondary transition-all"
                        >
                            Learn More
                        </Link>
                    </div>
                </div>

                <div ref={imageRef} className="relative h-[400px] md:h-[600px] w-full opacity-0">
                    <div className="absolute inset-0 bg-secondary/50 rounded-[2rem] md:rounded-[3rem] transform rotate-3"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-full h-full relative rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl border-4 md:border-8 border-background">
                            <Image
                                src="/product.jpeg"
                                alt="Modern Lifestyle"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Decorative gradient blur */}
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-secondary/20 rounded-full blur-3xl pointer-events-none"></div>
        </section>
    );
}
