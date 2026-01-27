'use client';

import Link from "next/link";
import { ShoppingCart, ArrowRight, ShoppingBag } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function CartPage() {
    // This would normally come from a state management store like Zustand
    const cartItems: any[] = [];

    return (
        <div className="min-h-screen bg-background pt-32 pb-24">
            <div className="container mx-auto px-6">
                <div className="flex flex-col gap-8">
                    <ScrollReveal direction="down" distance={20}>
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-2xl">
                                <ShoppingCart className="w-8 h-8 text-primary" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-bold tracking-tight text-accent">Your Cart</h1>
                                <p className="text-accent/60">Review your chosen luxury essentials</p>
                            </div>
                        </div>
                    </ScrollReveal>

                    {cartItems.length === 0 ? (
                        <ScrollReveal direction="up" distance={30} delay={0.2}>
                            <div className="bg-secondary/10 rounded-[2.5rem] p-12 md:p-24 text-center space-y-8 border border-secondary/20">
                                <div className="w-24 h-24 bg-background rounded-full flex items-center justify-center mx-auto shadow-xl">
                                    <ShoppingBag className="w-10 h-10 text-primary/40" />
                                </div>
                                <div className="space-y-2">
                                    <h2 className="text-2xl font-bold text-accent">Your cart is empty</h2>
                                    <p className="text-accent/60 max-w-xs mx-auto text-sm">Looks like you haven't added anything to your cart yet. Let's find something special.</p>
                                </div>
                                <Link
                                    href="/shop"
                                    className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-background rounded-full font-bold hover:bg-primary transition-all active:scale-95 shadow-lg shadow-accent/10"
                                >
                                    Start Shopping <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </ScrollReveal>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                            {/* Items List would go here */}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
