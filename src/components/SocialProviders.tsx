'use client';

import React from 'react';

export default function SocialProviders() {
    return (
        <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 py-3 px-4 bg-background border border-secondary/30 rounded-2xl hover:bg-secondary/10 transition-all active:scale-[0.98] group">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        fill="#4285F4"
                    />
                    <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34A853"
                    />
                    <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                        fill="#FBBC05"
                    />
                    <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        fill="#EA4335"
                    />
                </svg>
                <span className="text-[11px] font-bold uppercase tracking-wider text-accent/70">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 py-3 px-4 bg-background border border-secondary/30 rounded-2xl hover:bg-secondary/10 transition-all active:scale-[0.98] group">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.96.95-2.02 1.94-3.13 1.94-1.14 0-1.57-.73-3.11-.73-1.55 0-2.04.72-3.11.73-1.12.01-2.13-.94-3.13-1.94-2.03-2.06-3.58-5.83-3.58-9.1 0-5.36 3.34-8.2 6.64-8.2 1.68 0 3.2 1.18 4.22 1.18 1.01 0 2.87-1.4 4.88-1.4 2.11 0 4.67 1.25 5.92 3.4-4.5 2.65-3.77 8.35.79 10.23-.88 2.11-2.08 4.01-3.52 5.99zm-4.14-15.5c-.77-.92-1.3-2.22-.84-3.41 1.21-.05 2.68.72 3.5 1.7 1 1.14 1.25 2.5 1 3.46-1.36.11-2.82-.78-3.66-1.75z" />
                </svg>
                <span className="text-[11px] font-bold uppercase tracking-wider text-accent/70">Apple</span>
            </button>
        </div>
    );
}
