'use client';

import Link from "next/link";
import { Heart, ArrowRight, ShoppingBag, Trash2 } from "lucide-react";

export default function WishlistPage() {
    // This would normally come from a state management store or DB
    const wishlistItems: any[] = [];

    return (
        <div className="min-h-screen bg-background pt-32 pb-24">
            <div className="container mx-auto px-6">
                <div className="flex flex-col gap-8">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary/10 rounded-2xl">
                            <Heart className="w-8 h-8 text-primary fill-primary/20" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold tracking-tight text-accent">Wishlist</h1>
                            <p className="text-accent/60">Your curated collection of favorites</p>
                        </div>
                    </div>

                    {wishlistItems.length === 0 ? (
                        <div className="bg-secondary/10 rounded-[2.5rem] p-12 md:p-24 text-center space-y-8 border border-secondary/20">
                            <div className="w-24 h-24 bg-background rounded-full flex items-center justify-center mx-auto shadow-xl text-primary/30">
                                <Heart className="w-10 h-10" />
                            </div>
                            <div className="space-y-2">
                                <h2 className="text-2xl font-bold text-accent">Your wishlist is empty</h2>
                                <p className="text-accent/60 max-w-xs mx-auto text-sm">Save items you love to find them easily later and stay updated on their availability.</p>
                            </div>
                            <Link
                                href="/shop"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-background rounded-full font-bold hover:bg-primary transition-all active:scale-95 shadow-lg shadow-accent/10"
                            >
                                Browse Collections <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {/* Wishlist Items would go here */}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
