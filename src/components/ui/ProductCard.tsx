'use client';

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/db/schema";
import { useRef } from "react";
import { gsap } from "@/lib/utils/gsap";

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
            href={`/products/${product.id}`}
            ref={cardRef}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            className="group cursor-pointer block transition-shadow"
        >
            <div className="relative aspect-square bg-secondary/30 rounded-3xl overflow-hidden mb-6 border border-secondary/20 shadow-sm group-hover:shadow-2xl group-hover:border-primary/20 transition-all duration-500">
                {product.image && (
                    <div ref={imageRef} className="w-full h-full relative">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                        />
                    </div>
                )}
                <button className="absolute bottom-6 right-6 bg-background text-accent p-4 rounded-2xl shadow-xl opacity-100 translate-y-0 lg:opacity-0 lg:translate-y-4 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-300 hover:bg-primary hover:text-background">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                </button>
            </div>
            <div className="px-1 text-center">
                <h3 className="font-bold text-lg mb-1 text-accent group-hover:text-primary transition-colors">{product.name}</h3>
                <p className="font-bold text-primary">${product.price}</p>
            </div>
        </Link>
    );
}
