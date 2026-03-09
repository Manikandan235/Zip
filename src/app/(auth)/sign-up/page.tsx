'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import AuthForm from '@/components/auth/AuthForm';
import SocialProviders from '@/components/auth/SocialProviders';
import { useGSAP, gsap } from '@/utils/gsap';
import { signUp } from '@/services/auth';
import { useRouter } from 'next/navigation';

export default function SignUpPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const [error, setError] = React.useState<string>();

    const handleSignUp = async (data: any) => {
        setError(undefined);

        try {
            const formData = {
                email: data.email,
                password: data.password,
                name: data.name,
            };

            const response = await signUp(formData);

            if (response?.error) {
                setError(response.error);
                console.error('Sign up failed:', response.error);
            } else if (response?.data) {
                // Success - redirect is usually handled by Better Auth or router
                // Since we're using a server action that calls auth.api, session is set via cookies automatically
                router.push('/');
                router.refresh();
            }
        } catch (err) {
            setError("An unexpected error occurred.");
            console.error(err);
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
                <h1 className="text-5xl font-bold text-accent tracking-tighter brand-text italic">Create Account</h1>
                <p className="text-accent/60 text-lg font-medium">Join our community and elevate your lifestyle.</p>
            </div>

            <AuthForm type="sign-up" onSubmit={handleSignUp} error={error} />

            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-secondary/30"></div>
                </div>
                <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-[0.2em]">
                    <span className="bg-background px-4 text-accent/40 text-center">Or register with</span>
                </div>
            </div>

            <SocialProviders />

            <p className="text-center text-sm text-accent/60">
                Already have an account?{' '}
                <Link href="/sign-in" className="text-primary font-bold hover:underline underline-offset-4 transition-all">
                    Sign in to account
                </Link>
            </p>
        </div>
    );
}
