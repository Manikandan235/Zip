'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import AuthForm from '@/components/AuthForm';
import SocialProviders from '@/components/SocialProviders';

export default function SignInPage() {
    const handleSignIn = (e: React.FormEvent) => {
        e.preventDefault();
        // Auth logic goes here
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-8"
        >
            <div className="space-y-2">
                <h1 className="text-4xl font-bold text-accent tracking-tight brand-text italic">Welcome Back</h1>
                <p className="text-accent/60 text-sm">Please enter your details to sign in to your account.</p>
            </div>

            <AuthForm type="sign-in" onSubmit={handleSignIn} />

            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-secondary/30"></div>
                </div>
                <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-[0.2em]">
                    <span className="bg-background px-4 text-accent/40 text-center">Or continue with</span>
                </div>
            </div>

            <SocialProviders />

            <p className="text-center text-sm text-accent/60">
                Don&apos;t have an account?{' '}
                <Link href="/sign-up" className="text-primary font-bold hover:underline underline-offset-4 transition-all">
                    Sign up for free
                </Link>
            </p>
        </motion.div>
    );
}
