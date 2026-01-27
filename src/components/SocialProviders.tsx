'use client';

import React from 'react';
import { Github, Chrome, Twitter } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SocialProviders() {
    const providers = [
        { name: 'Google', icon: Chrome, color: 'hover:text-[#4285F4] hover:bg-[#4285F4]/5' },
        { name: 'GitHub', icon: Github, color: 'hover:text-black hover:bg-black/5' },
        { name: 'Twitter', icon: Twitter, color: 'hover:text-[#1DA1F2] hover:bg-[#1DA1F2]/5' },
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
                    className={`flex items-center justify-center p-4 bg-background/40 backdrop-blur-md border border-secondary/20 rounded-2xl transition-all duration-300 group shadow-sm hover:shadow-xl hover:shadow-accent/5 ${provider.color}`}
                >
                    <provider.icon className="w-5 h-5 text-accent/40 group-hover:text-inherit transition-colors" />
                    <span className="sr-only">{provider.name}</span>
                </motion.button>
            ))}
        </div>
    );
}
