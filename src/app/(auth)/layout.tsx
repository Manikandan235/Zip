'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <main className="min-h-screen bg-background flex flex-col lg:flex-row overflow-hidden font-primary">
            {/* Left Side: Visual/Branding (Hidden on mobile) */}
            <div className="hidden lg:flex w-1/2 relative bg-secondary/20 items-center justify-center p-24 overflow-hidden border-r border-accent/5">
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 2, ease: "easeOut" }}
                        className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
                        className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2"
                    />
                </div>

                <div className="relative z-10 space-y-12">
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <Link href="/" className="text-4xl brand-text tracking-tighter inline-block hover:scale-105 transition-transform duration-300">
                            MY<span className="text-primary italic">STORE</span>
                        </Link>
                    </motion.div>

                    <div className="space-y-6 max-w-md">
                        <motion.h2
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                            className="text-5xl font-bold text-accent leading-[1.1] tracking-tighter italic brand-text"
                        >
                            Elevate your daily living.
                        </motion.h2>
                        <motion.p
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                            className="text-accent/60 text-lg leading-relaxed"
                        >
                            Join a community of individuals who appreciate the finer details of modern lifestyle essentials.
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
                        className="pt-12 grid grid-cols-2 gap-8 border-t border-accent/10"
                    >
                        <div>
                            <p className="text-3xl font-bold text-primary">50k+</p>
                            <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-accent/40 mt-1">Verified Members</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-primary">24/7</p>
                            <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-accent/40 mt-1">Concierge Support</p>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Right Side: Auth Forms */}
            <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-12 lg:p-24 relative overflow-y-auto bg-background">
                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-[420px] space-y-10 py-12"
                >
                    <div className="lg:hidden text-center mb-12">
                        <Link href="/" className="text-3xl brand-text tracking-tighter">
                            MY<span className="text-primary italic">STORE</span>
                        </Link>
                    </div>
                    {children}
                </motion.div>

                {/* Mobile/Small Screen Decorative Element */}
                <div className="lg:hidden absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
            </div>
        </main>
    );
}
