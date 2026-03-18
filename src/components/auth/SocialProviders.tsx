'use client';

import React from 'react';
import { Chrome } from 'lucide-react';
import { motion } from 'framer-motion';
import { signIn } from '@/db/auth-client';

const AppleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.403-2.363-2.013-.156-3.675 1.04-4.61 1.04zm1.208-3.13c.896-1.09 1.506-2.584 1.35-4.104-1.285.052-2.844.857-3.766 1.948-.831.961-1.558 2.519-1.35 4.052 1.441.104 2.922-.818 3.766-1.896z" />
    </svg>
);

export default function SocialProviders() {
    const handleSocialLogin = async (provider: 'google' | 'apple') => {
        try {
            await signIn.social({
                provider,
                callbackURL: '/profile',
            });
        } catch (error) {
            console.error(`${provider} login failed:`, error);
        }
    };

    const providers = [
        {
            name: 'Google',
            id: 'google' as const,
            icon: Chrome,
            color: 'hover:text-[#4285F4] hover:bg-[#4285F4]/5 text-accent/60'
        },
        {
            name: 'Apple',
            id: 'apple' as const,
            icon: AppleIcon,
            color: 'hover:text-black hover:bg-black/5 text-accent/60'
        },
    ];

    return (
        <div className="grid grid-cols-2 gap-4">
            {providers.map((provider, i) => (
                <motion.button
                    key={provider.name}
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * i }}
                    onClick={() => handleSocialLogin(provider.id)}
                    className={`flex items-center justify-center gap-3 p-4 bg-background/40 backdrop-blur-md border border-secondary/20 rounded-2xl transition-all duration-300 group shadow-sm hover:shadow-xl hover:shadow-accent/5 ${provider.color}`}
                >
                    <provider.icon className="w-5 h-5 transition-colors" />
                    <span className="text-sm font-bold text-accent/80 group-hover:text-inherit">{provider.name}</span>
                </motion.button>
            ))}
        </div>
    );
}
