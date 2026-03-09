'use client';

import React, { useRef, useState } from 'react';
import { Mail, Lock, User, ArrowRight, Loader2 } from 'lucide-react';
import { useGSAP, gsap } from '@/utils/gsap';

interface AuthFormProps {
    type: 'sign-in' | 'sign-up';
    onSubmit: (data: any) => Promise<void>;
    error?: string;
}

export default function AuthForm({ type, onSubmit, error }: AuthFormProps) {
    const formRef = useRef<HTMLFormElement>(null);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });

    useGSAP(() => {
        if (!formRef.current) return;

        const elements = formRef.current.querySelectorAll('.auth-input-item');

        // Staggered entrance
        gsap.fromTo(elements,
            { y: 15, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out', delay: 0.2 }
        );
    }, { scope: formRef });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await onSubmit(formData);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full">
            <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="space-y-6"
            >
                {error && (
                    <div className="p-4 rounded-xl bg-red-50 text-red-600 border border-red-100 text-sm font-medium animate-in fade-in slide-in-from-top-2">
                        {error}
                    </div>
                )}

                {type === 'sign-up' && (
                    <div className="space-y-2 auth-input-item opacity-0">
                        <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-accent/40 px-1">Full Name</label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-accent/30 group-focus-within:text-primary transition-colors duration-300">
                                <User className="w-5 h-5" />
                            </div>
                            <input
                                type="text"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full pl-14 pr-6 py-4.5 bg-secondary/10 border border-secondary/20 rounded-2xl focus:outline-none focus:ring-0 focus:border-primary/40 transition-all text-accent placeholder:text-accent/20 font-medium"
                                required
                            />
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary transition-all duration-500 group-focus-within:w-[80%]" />
                        </div>
                    </div>
                )}

                <div className="space-y-2 auth-input-item opacity-0">
                    <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-accent/40 px-1">Email Address</label>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-accent/30 group-focus-within:text-primary transition-colors duration-300">
                            <Mail className="w-5 h-5" />
                        </div>
                        <input
                            type="email"
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full pl-14 pr-6 py-4.5 bg-secondary/10 border border-secondary/20 rounded-2xl focus:outline-none focus:ring-0 focus:border-primary/40 transition-all text-accent placeholder:text-accent/20 font-medium"
                            required
                        />
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary transition-all duration-500 group-focus-within:w-[80%]" />
                    </div>
                </div>

                <div className="space-y-2 auth-input-item opacity-0">
                    <div className="flex items-center justify-between px-1">
                        <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-accent/40">Password</label>
                        {type === 'sign-in' && (
                            <button type="button" className="text-[10px] uppercase font-bold tracking-[0.2em] text-primary hover:text-accent transition-colors">Forgot?</button>
                        )}
                    </div>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-accent/30 group-focus-within:text-primary transition-colors duration-300">
                            <Lock className="w-5 h-5" />
                        </div>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            className="w-full pl-14 pr-6 py-4.5 bg-secondary/10 border border-secondary/20 rounded-2xl focus:outline-none focus:ring-0 focus:border-primary/40 transition-all text-accent placeholder:text-accent/20 font-medium"
                            required
                        />
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary transition-all duration-500 group-focus-within:w-[80%]" />
                    </div>
                </div>

                <div className="auth-input-item opacity-0 pt-4">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-5 bg-accent text-background rounded-2xl font-bold transition-all shadow-xl shadow-accent/10 flex items-center justify-center gap-2 group hover:bg-primary active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <Loader2 className="w-6 h-6 animate-spin" />
                        ) : (
                            <>
                                <span className="tracking-tight text-lg">{type === 'sign-in' ? 'Sign In to Account' : 'Create Your Account'}</span>
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}

