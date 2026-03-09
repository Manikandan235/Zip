'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <main className="min-h-screen bg-background flex items-stretch overflow-hidden font-primary selection:bg-primary/30">
            {/* Left Column: Brand Story & Atmosphere */}
            <div className="hidden lg:flex flex-col w-[45%] relative bg-[#F4EDE4] p-16 justify-between overflow-hidden">
                {/* Architectural Background Elements */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(104,59,43,0.05),transparent_70%)]" />
                    <motion.div
                        initial={{ opacity: 0, x: -100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px]"
                    />
                </div>

                <div className="relative z-10">
                    <Link href="/" className="group flex items-center gap-4">
                        <div className="relative w-12 h-12 md:w-14 md:h-14">
                            <Image
                                src="/images/sagar-logo.png"
                                alt="Sagar Logo"
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                        <span className="text-2xl font-bold tracking-tighter text-accent brand-text italic">
                            SAGAR <span className="text-primary">NILGIRI</span><br /> PRODUCTS
                        </span>
                    </Link>
                </div>

                <div className="relative z-10 max-w-md space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <h2 className="text-6xl font-bold text-accent leading-[0.95] tracking-tighter brand-text mb-6">
                            Treasures of <br />
                            <span className="text-primary italic font-serif">Mountain</span> Purity.
                        </h2>
                        <p className="text-accent/60 text-lg leading-relaxed font-medium italic">
                            "Connecting you to the hills of Ooty through authentic, hand-picked treasures since 1967."
                        </p>
                    </motion.div>
                </div>

                <div className="relative z-10 flex items-center gap-12 text-accent/40 font-bold uppercase tracking-[0.2em] text-[10px]">
                    <div className="flex flex-col gap-1">
                        <span className="text-primary text-2xl font-bold tracking-tight">01.</span>
                        <span>Authentic</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="text-primary text-2xl font-bold tracking-tight">02.</span>
                        <span>Heritage</span>
                    </div>
                    <div className="flex flex-col gap-1">
                        <span className="text-primary text-2xl font-bold tracking-tight">03.</span>
                        <span>Purity</span>
                    </div>
                </div>
            </div>

            {/* Right Column: Interactive Form Space */}
            <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-12 lg:p-24 bg-background relative overflow-y-auto">
                <motion.div
                    initial={{ scale: 0.98, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-[480px] relative z-10"
                >
                    <div className="lg:hidden text-center mb-16">
                        <Link href="/" className="text-3xl font-bold tracking-tighter text-accent inline-block italic">
                            SAGAR <span className="text-primary">NILGIRI</span>
                        </Link>
                    </div>
                    {children}
                </motion.div>
            </div>
        </main>
    );
}
