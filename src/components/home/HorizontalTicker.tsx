'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/utils/gsap';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/db/schema';

interface HorizontalTickerProps {
    products: Product[];
}

export default function HorizontalTicker({ products }: HorizontalTickerProps) {
    const tickerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (!contentRef.current) return;

        const content = contentRef.current;

        // Loop animation using a timeline
        const loop = gsap.to(content, {
            xPercent: -33.33,
            duration: 20,
            repeat: -1,
            ease: "none",
        });

        // Optional: Pause on hover
        content.addEventListener('mouseenter', () => loop.pause());
        content.addEventListener('mouseleave', () => loop.play());

    }, { scope: tickerRef });

    // Duplicate products for a seamless loop, or use mock names if empty
    const mockItems = products.length > 0 ? products : [
        { id: '1', name: 'Premium Watch', price: '499.00' },
        { id: '2', name: 'Studio Audio', price: '299.00' },
        { id: '3', name: 'Luxury Suit', price: '899.00' },
        { id: '4', name: 'Elegant Chair', price: '1299.00' },
        { id: '5', name: 'Silver Pen', price: '149.00' },
    ] as any;

    const displayProducts = [...mockItems, ...mockItems, ...mockItems];

    return (
        <section ref={tickerRef} className="py-12 bg-accent text-background overflow-hidden border-y border-white/10 relative">
            <div className="flex items-center">
                <div
                    ref={contentRef}
                    className="flex gap-20 whitespace-nowrap px-8 items-center w-max"
                >
                    {displayProducts.map((product, idx) => (
                        <div
                            key={`${product.id}-${idx}`}
                            className="flex items-center gap-8 group cursor-pointer flex-shrink-0"
                        >
                            <span className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-white/20 group-hover:text-primary transition-colors duration-500">
                                {product.name}
                            </span>
                            <span className="text-2xl font-brand italic text-primary">
                                ${product.price}
                            </span>
                            <div className="w-3 h-3 rounded-full bg-primary/30" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
