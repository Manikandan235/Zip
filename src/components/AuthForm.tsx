'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';

interface AuthFormProps {
    type: 'sign-in' | 'sign-up';
    onSubmit: (e: React.FormEvent) => void;
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { y: 10, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};

export default function AuthForm({ type, onSubmit }: AuthFormProps) {
    return (
        <motion.form
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            onSubmit={onSubmit}
            className="space-y-5"
        >
            {type === 'sign-up' && (
                <motion.div variants={itemVariants} className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-accent/40 px-1">Full Name</label>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-accent/30 group-focus-within:text-primary transition-colors">
                            <User className="w-5 h-5" />
                        </div>
                        <input
                            type="text"
                            placeholder="John Doe"
                            className="w-full pl-12 pr-4 py-4 bg-secondary/10 border border-secondary/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all text-accent placeholder:text-accent/20"
                            required
                        />
                    </div>
                </motion.div>
            )}

            <motion.div variants={itemVariants} className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-accent/40 px-1">Email Address</label>
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-accent/30 group-focus-within:text-primary transition-colors">
                        <Mail className="w-5 h-5" />
                    </div>
                    <input
                        type="email"
                        placeholder="john@example.com"
                        className="w-full pl-12 pr-4 py-4 bg-secondary/10 border border-secondary/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all text-accent placeholder:text-accent/20"
                        required
                    />
                </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-accent/40 px-1">Password</label>
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-accent/30 group-focus-within:text-primary transition-colors">
                        <Lock className="w-5 h-5" />
                    </div>
                    <input
                        type="password"
                        placeholder="••••••••"
                        className="w-full pl-12 pr-4 py-4 bg-secondary/10 border border-secondary/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all text-accent placeholder:text-accent/20"
                        required
                    />
                </div>
            </motion.div>

            <motion.button
                variants={itemVariants}
                whileHover={{ scale: 1.01, backgroundColor: 'var(--primary)', color: 'white' }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 bg-accent text-background rounded-2xl font-bold transition-all shadow-xl shadow-accent/10 flex items-center justify-center gap-2 group"
            >
                {type === 'sign-in' ? 'Sign In' : 'Create Account'}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
        </motion.form>
    );
}
