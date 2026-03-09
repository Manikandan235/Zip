'use client';

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/db/schema";
import { useRef } from "react";
import { gsap } from "@/utils/gsap";

export default function ProductCard({ product }: { product: Product }) {
    const cardRef = useRef<HTMLAnchorElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    const onMouseEnter = () => {
        gsap.to(imageRef.current, { scale: 1.1, duration: 0.6, ease: "power2.out" });
        gsap.to(cardRef.current, { y: -10, duration: 0.4, ease: "power2.out" });
    };

    const onMouseLeave = () => {
        gsap.to(imageRef.current, { scale: 1, duration: 0.6, ease: "power2.inOut" });
        gsap.to(cardRef.current, { y: 0, duration: 0.4, ease: "power2.inOut" });
    };

    return (
        <Link
            href={`/product/${product.id}`}
            ref={cardRef}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            className="group cursor-pointer block transition-all duration-500 ease-out hover:-translate-y-2"
        >
            <div className="relative aspect-square bg-secondary/20 rounded-[2.5rem] overflow-hidden mb-6 border border-secondary/10 group-hover:border-primary/30 transition-all duration-700">
                {product.image && (
                    <div ref={imageRef} className="w-full h-full relative overflow-hidden">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover transition-transform duration-1000 group-hover:scale-110 ease-out"
                        />
                        {/* Overlay Gradient for depth */}
                        <div className="absolute inset-0 bg-gradient-to-t from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                )}

                {/* View Details Floating Indicator */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-accent/5 backdrop-blur-[2px]">
                    <span className="px-6 py-3 bg-background/90 text-accent text-xs font-bold uppercase tracking-widest rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        View Details
                    </span>
                </div>

                <button className="absolute bottom-6 right-6 bg-primary text-background p-4 rounded-2xl shadow-xl z-20 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 hover:scale-110 active:scale-90">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                </button>
            </div>
            <div className="px-2 text-center">
                <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-2 opacity-60">Essential Collection</p>
                <h3 className="font-bold text-xl mb-1 text-accent group-hover:text-primary transition-colors tracking-tight">{product.name}</h3>
                <div className="flex items-center justify-center gap-3">
                    <div className="h-px w-4 bg-secondary" />
                    <p className="font-bold text-accent/80 text-lg">${product.price}</p>
                    <div className="h-px w-4 bg-secondary" />
                </div>
            </div>
        </Link>
    );
}

