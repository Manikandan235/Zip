import { Search, Home, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-6">
            <div className="max-w-md w-full text-center space-y-8">
                <div className="flex justify-center">
                    <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center relative">
                        <Search className="w-10 h-10 text-primary" />
                        <span className="absolute -top-1 -right-1 text-5xl font-bold text-accent/10 select-none">404</span>
                    </div>
                </div>

                <div className="space-y-3">
                    <h1 className="text-4xl font-bold text-accent tracking-tighter italic brand-text">Page Not Found</h1>
                    <p className="text-accent/60 font-medium">
                        The page you are looking for doesn&apos;t exist or has been moved.
                    </p>
                </div>

                <div className="flex flex-col gap-3">
                    <Link
                        href="/"
                        className="w-full py-5 bg-accent text-background rounded-2xl font-bold transition-all flex items-center justify-center gap-2 hover:bg-primary active:scale-95 shadow-xl shadow-accent/10"
                    >
                        <Home className="w-5 h-5" />
                        Back to Store
                    </Link>

                    <button
                        className="w-full py-5 bg-secondary/10 text-accent rounded-2xl font-bold transition-all flex items-center justify-center gap-2 hover:bg-secondary/20 active:scale-95"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Go Back
                    </button>
                </div>
            </div>
        </div>
    );
}
