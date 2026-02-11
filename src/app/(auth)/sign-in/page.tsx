'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import AuthForm from '@/components/auth/AuthForm';
import SocialProviders from '@/components/auth/SocialProviders';
import { useGSAP, gsap } from '@/utils/gsap';
import { signIn } from '@/db/auth-client';
import { useRouter } from 'next/navigation';

export default function SignInPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    const handleSignIn = async (data: any) => {
        const { error } = await signIn.email({
            email: data.email,
            password: data.password,
            callbackURL: '/',
        });

        if (!error) {
            router.push('/');
            router.refresh();
        } else {
            console.error('Sign in failed:', error);
        }
    };

    useGSAP(() => {
        gsap.fromTo(containerRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
        );
    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="space-y-10 opacity-0 relative">
            <div className="space-y-3">
                <h1 className="text-5xl font-bold text-accent tracking-tighter brand-text italic">Welcome Back</h1>
                <p className="text-accent/60 text-lg font-medium">Please enter your details to sign in.</p>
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
        </div>
    );
}
