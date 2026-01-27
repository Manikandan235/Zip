'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCcw, Home } from 'lucide-react';
import Link from 'next/link';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error('Unhandled Runtime Error:', error);
    }, [error]);

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-6">
            <div className="max-w-md w-full text-center space-y-8">
                <div className="flex justify-center">
                    <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center">
                        <AlertTriangle className="w-12 h-12 text-red-500" />
                    </div>
                </div>

                <div className="space-y-3">
                    <h1 className="text-4xl font-bold text-accent tracking-tighter">Something went wrong</h1>
                    <p className="text-accent/60 font-medium">
                        We encountered an unexpected error. Our team has been notified.
                    </p>
                </div>

                <div className="flex flex-col gap-3">
                    <button
                        onClick={reset}
                        className="w-full py-4 bg-accent text-background rounded-2xl font-bold transition-all flex items-center justify-center gap-2 hover:bg-primary active:scale-95"
                    >
                        <RefreshCcw className="w-5 h-5" />
                        Try Again
                    </button>

                    <Link
                        href="/"
                        className="w-full py-4 bg-secondary/10 text-accent rounded-2xl font-bold transition-all flex items-center justify-center gap-2 hover:bg-secondary/20 active:scale-95"
                    >
                        <Home className="w-5 h-5" />
                        Go Back Home
                    </Link>
                </div>

                {process.env.NODE_ENV === 'development' && (
                    <div className="p-4 bg-secondary/5 rounded-2xl text-left overflow-auto max-h-40">
                        <p className="text-xs font-mono text-red-500/80 break-words">
                            {error.message}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
