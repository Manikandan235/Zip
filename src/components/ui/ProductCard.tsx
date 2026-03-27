'use client';

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/db/schema";
import { useRef } from "react";
import { gsap } from "@/utils/gsap";
import { useStore } from "@/lib/store";
import { ShoppingBag, Heart } from "lucide-react";

export default function ProductCard({ product }: { product: Product }) {
    const cardRef = useRef<HTMLAnchorElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);
    const { addToCart, toggleWishlist, isInWishlist } = useStore();
    const isWishlisted = isInWishlist(product.id);

    const onMouseEnter = () => {
        gsap.to(imageRef.current, { scale: 1.1, duration: 0.6, ease: "power2.out" });
        gsap.to(cardRef.current, { y: -10, duration: 0.4, ease: "power2.out" });
    };

    const onMouseLeave = () => {
        gsap.to(imageRef.current, { scale: 1, duration: 0.6, ease: "power2.inOut" });
        gsap.to(cardRef.current, { y: 0, duration: 0.4, ease: "power2.inOut" });
    };

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
        // Add a small animation or toast here if needed
    };

    const handleToggleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(product);
    };

    return (
        <Link
            href={`/product/${product.id}`}
            ref={cardRef}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            className="group cursor-pointer block transition-all duration-500 ease-out h-full"
        >
            <div className="relative h-full flex flex-col bg-white rounded-3xl md:rounded-[2.5rem] overflow-hidden border border-secondary/10 group-hover:border-primary/30 transition-all duration-700 shadow-md hover:shadow-2xl">
                {product.image && (
                    <div className="relative aspect-square w-full overflow-hidden bg-secondary/5 p-4 md:p-8">
                        <div ref={imageRef} className="w-full h-full relative">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-contain transition-transform duration-1000 group-hover:scale-110 ease-out"
                            />
                        </div>
                        
                        {/* Wishlist Button */}
                        <button 
                            onClick={handleToggleWishlist}
                            className={`absolute top-4 left-4 md:top-6 md:left-6 p-2.5 md:p-3 rounded-full backdrop-blur-md border transition-all duration-300 z-30 ${isWishlisted ? 'bg-primary border-primary text-background' : 'bg-white/10 border-white/20 text-white hover:bg-white hover:text-primary'}`}
                        >
                            <Heart className={`w-4 h-4 md:w-5 md:h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                        </button>
                    </div>
                )}

                {/* Content Section */}
                <div className="flex-1 p-4 md:p-8 flex flex-col justify-between bg-gradient-to-b from-transparent to-secondary/5">
                    <div>
                        <p className="text-[9px] md:text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-2 md:mb-3 opacity-90">
                            {(product.stock ?? 0) > 0 ? 'In Stock' : 'Out of Stock'}
                        </p>
                        <h3 className="font-bold text-base md:text-xl mb-2 text-accent group-hover:text-primary transition-colors tracking-tight leading-tight">
                            {product.name}
                        </h3>
                    </div>
                    
                    <div className="flex items-center justify-between gap-1 md:gap-4 mt-2 md:mt-4">
                        <div className="flex flex-col">
                            <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-accent/60 font-bold mb-0.5 md:mb-1">Price</span>
                            <p className="font-bold text-accent text-lg md:text-2xl">₹{product.price}</p>
                        </div>
                        
                        <button 
                            onClick={handleAddToCart}
                            className="bg-primary text-background p-2.5 md:p-4 rounded-xl md:rounded-2xl shadow-lg shadow-primary/20 transform group-hover:scale-110 transition-all duration-500 hover:bg-accent active:scale-95"
                        >
                            <ShoppingBag className="w-4 h-4 md:w-5 md:h-5" />
                        </button>
                    </div>
                </div>

                {/* View Details Hover Overlay */}
                <div className="absolute inset-x-0 top-0 h-2/3 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <span className="px-6 py-3 bg-accent/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-[0.3em] rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        View Details
                    </span>
                </div>
            </div>
        </Link>
    );
}

