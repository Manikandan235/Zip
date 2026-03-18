'use client';

import { useState } from "react";
import { Minus, Plus, Heart, ShoppingBag } from "lucide-react";
import { useStore } from "@/lib/store";
import { Product } from "@/db/schema";
import { motion } from "framer-motion";

export default function ProductActions({ product }: { product: Product }) {
    const [quantity, setQuantity] = useState(1);
    const { addToCart, toggleWishlist, isInWishlist } = useStore();
    const isWishlisted = isInWishlist(product.id);

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart(product);
        }
        // Small feedback
        setQuantity(1);
    };

    return (
        <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center bg-secondary/30 rounded-2xl border border-accent/5 p-1">
                <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:text-primary transition-colors"
                >
                    <Minus className="w-4 h-4" />
                </button>
                <span className="px-6 font-bold text-accent min-w-[50px] text-center">{quantity}</span>
                <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:text-primary transition-colors"
                >
                    <Plus className="w-4 h-4" />
                </button>
            </div>
            
            <motion.button 
                whileTap={{ scale: 0.95 }}
                onClick={handleAddToCart}
                className="flex-1 min-w-[200px] flex items-center justify-center gap-3 bg-accent text-background py-5 rounded-2xl font-bold text-sm uppercase tracking-[0.2em] hover:bg-primary transition-all shadow-xl shadow-accent/20"
            >
                <ShoppingBag className="w-5 h-5" />
                Add to Cart
            </motion.button>
            
            <motion.button 
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleWishlist(product)}
                className={`p-5 rounded-2xl border transition-all shadow-sm ${
                    isWishlisted 
                    ? 'bg-rose-500 border-rose-500 text-white shadow-rose-200' 
                    : 'bg-background border-accent/10 text-accent hover:text-rose-500 hover:bg-rose-50'
                }`}
            >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
            </motion.button>
        </div>
    );
}
