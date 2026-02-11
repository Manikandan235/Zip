'use client';

import { Github, Chrome, Twitter } from 'lucide-react';
import { motion } from 'framer-motion';
import { signIn } from '@/db/auth-client';

export default function SocialProviders() {
    const handleSocialLogin = async (provider: 'google' | 'github') => {
        try {
            await signIn.social({
                provider,
                callbackURL: '/',
            });
        } catch (error) {
            console.error(`${provider} login failed:`, error);
        }
    };

    const providers = [
        { name: 'Google', id: 'google' as const, icon: Chrome, color: 'hover:text-[#4285F4] hover:bg-[#4285F4]/5' },
        { name: 'GitHub', id: 'github' as const, icon: Github, color: 'hover:text-black hover:bg-black/5' },
        { name: 'Twitter', id: 'twitter' as const, icon: Twitter, color: 'hover:text-[#1DA1F2] hover:bg-[#1DA1F2]/5' },
    ];

    return (
        <div className="grid grid-cols-3 gap-4">
            {providers.map((provider, i) => (
                <motion.button
                    key={provider.name}
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * i }}
                    onClick={() => provider.id !== 'twitter' && handleSocialLogin(provider.id as any)}
                    className={`flex items-center justify-center p-4 bg-background/40 backdrop-blur-md border border-secondary/20 rounded-2xl transition-all duration-300 group shadow-sm hover:shadow-xl hover:shadow-accent/5 ${provider.color}`}
                >
                    <provider.icon className="w-5 h-5 text-accent/40 group-hover:text-inherit transition-colors" />
                    <span className="sr-only">{provider.name}</span>
                </motion.button>
            ))}
        </div>
    );
}
