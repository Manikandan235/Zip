import Link from "next/link";
import { ShoppingCart, User } from "lucide-react";

export default function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-secondary/30">
            <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                <Link href="/" className="text-2xl brand-text tracking-tighter hover:opacity-80 transition-opacity">
                    MY<span className="text-primary">STORE</span>
                </Link>

                <nav className="hidden md:flex items-center gap-8">
                    <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
                        Home
                    </Link>
                    <Link href="/shop" className="text-sm font-medium hover:text-primary transition-colors">
                        Shop
                    </Link>
                    <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
                        About
                    </Link>
                    <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
                        Contact
                    </Link>
                </nav>

                <div className="flex items-center gap-4">
                    <button className="p-2 hover:bg-secondary/50 rounded-full transition-colors text-accent">
                        <ShoppingCart className="w-5 h-5" />
                    </button>
                    <button className="p-2 hover:bg-secondary/50 rounded-full transition-colors text-accent">
                        <User className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </header>
    );
}
