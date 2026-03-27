'use client';

import { motion } from "framer-motion";
import ProductCard from "@/components/ui/ProductCard";
import { Product } from "@/db/schema";

interface ProductMarqueeProps {
    products: Product[];
}

export default function ProductMarquee({ products }: ProductMarqueeProps) {
    // Duplicate products for a seamless loop
    const doubledProducts = [...products, ...products, ...products];

    return (
        <div className="relative w-full overflow-hidden py-10">
            <motion.div
                className="flex gap-4 md:gap-8"
                animate={{
                    x: ["-33.33%", "0%"]
                }}
                transition={{
                    x: {
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear",
                    },
                }}
                style={{ width: `max-content` }}
            >
                {doubledProducts.map((product, index) => (
                    <div key={`${product.id}-${index}`} className="w-[210px] md:w-[320px] flex-shrink-0">
                        <ProductCard product={product} />
                    </div>
                ))}
            </motion.div>
            
            {/* Fading Edges */}
            <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        </div>
    );
}
