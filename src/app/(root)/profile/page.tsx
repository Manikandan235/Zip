'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { User, Package, Heart, Settings, LogOut, ArrowRight, Sparkles, ShoppingBag } from 'lucide-react';

export default function ProfilePage() {
    // For now, we'll simulate a "not logged in" state or a "guest" view
    // since we haven't implemented the actual auth logic yet.
    const isLoggedIn = false;

    if (!isLoggedIn) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center px-4 pt-40 pb-20 bg-background">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="max-w-md w-full text-center space-y-8"
                >
                    <div className="relative inline-block">
                        <div className="w-24 h-24 bg-secondary/30 rounded-full flex items-center justify-center mb-6 mx-auto">
                            <User className="w-12 h-12 text-accent" />
                        </div>
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                rotate: [0, 10, -10, 0]
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="absolute -top-2 -right-2 w-8 h-8 bg-accent text-background rounded-full flex items-center justify-center shadow-lg"
                        >
                            <Sparkles className="w-4 h-4" />
                        </motion.div>
                    </div>

                    <div className="space-y-4">
                        <h1 className="text-4xl font-display font-bold text-foreground tracking-tight">
                            Personalize Your <span className="text-accent italic font-serif">Experience</span>
                        </h1>
                        <p className="text-foreground/60 text-lg">
                            Sign in to track orders, save your wishlist, and get exclusive member-only offers.
                        </p>
                    </div>

                    <div className="flex flex-col gap-4">
                        <Link
                            href="/sign-in"
                            className="w-full py-4 bg-accent text-background rounded-2xl font-bold hover:bg-primary transition-all shadow-xl shadow-accent/10 flex items-center justify-center gap-2 group"
                        >
                            Sign In
                            <LogOut className="w-4 h-4 rotate-180 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            href="/sign-up"
                            className="w-full py-4 border-2 border-accent/20 text-accent rounded-2xl font-bold hover:bg-accent/5 transition-all flex items-center justify-center gap-2 group"
                        >
                            Create an Account
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="pt-12 grid grid-cols-3 gap-4 border-t border-accent/10">
                        <div className="flex flex-col items-center gap-2">
                            <Package className="w-5 h-5 text-accent/60" />
                            <span className="text-xs font-medium uppercase tracking-widest text-foreground/40 text-center">Orders</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <Heart className="w-5 h-5 text-accent/60" />
                            <span className="text-xs font-medium uppercase tracking-widest text-foreground/40 text-center">Wishlist</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <ShoppingBag className="w-5 h-5 text-accent/60" />
                            <span className="text-xs font-medium uppercase tracking-widest text-foreground/40 text-center">Shopping</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 pb-20 bg-background">
            <div className="flex flex-col md:flex-row gap-12">
                {/* Sidebar */}
                <aside className="w-full md:w-64 space-y-8">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center text-background text-2xl font-bold">
                            M
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-foreground">Manikandan</h2>
                            <p className="text-sm text-foreground/60">Member since 2024</p>
                        </div>
                    </div>

                    <nav className="space-y-1">
                        {[
                            { icon: Package, label: 'Orders', active: true },
                            { icon: Heart, label: 'Wishlist', active: false },
                            { icon: Settings, label: 'Settings', active: false },
                        ].map((item) => (
                            <button
                                key={item.label}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${item.active
                                    ? 'bg-accent text-background font-bold shadow-lg shadow-accent/20'
                                    : 'text-foreground/60 hover:bg-secondary/30'
                                    }`}
                            >
                                <item.icon className="w-5 h-5" />
                                {item.label}
                            </button>
                        ))}
                        <button className="w-full flex items-center gap-3 px-4 py-8 text-red-500/80 hover:text-red-500 transition-colors">
                            <LogOut className="w-5 h-5" />
                            Logout
                        </button>
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1 space-y-8">
                    <header className="flex items-center justify-between">
                        <h1 className="text-3xl font-display font-bold text-foreground">My Profile</h1>
                    </header>

                    {/* Simplified for now */}
                    <div className="bg-secondary/20 rounded-3xl p-8 border border-accent/10">
                        <p className="text-foreground/60 italic">Your orders will appear here once you make a purchase.</p>
                    </div>
                </main>
            </div>
        </div>
    );
}
