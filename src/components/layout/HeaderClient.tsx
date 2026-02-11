'use client';

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { gsap, useGSAP } from "@/utils/gsap";
import { ShoppingCart, User, Menu, X, Search, ChevronDown, Heart } from "lucide-react";
import type { Category } from "@/db/schema";

import { useSession, signOut } from "@/db/auth-client";

interface HeaderProps {
    initialCategories: Category[];
}

export default function HeaderClient({ initialCategories = [] }: HeaderProps) {
    const { data: session } = useSession();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [categories, setCategories] = useState<Category[]>(initialCategories);
    const headerRef = useRef<HTMLElement>(null);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const handleSignOut = async () => {
        await signOut({
            fetchOptions: {
                onSuccess: () => {
                    window.location.reload();
                },
            },
        });
    };

    useGSAP(() => {
        gsap.fromTo('.nav-link-item',
            { y: -10, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'back.out(1.7)', delay: 0.5 }
        );
    }, { scope: headerRef });

    useEffect(() => {
        if (initialCategories.length > 0) {
            setCategories(initialCategories);
        } else {
            // Only fetch if initialCategories wasn't provided
            fetch('/api/categories')
                .then(res => res.json())
                .then(data => setCategories(data))
                .catch(err => console.error("Error fetching categories:", err));
        }
    }, [initialCategories]);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMenuOpen]);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Shop', href: '/shop' },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <>
            <motion.header
                ref={headerRef}
                className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 text-accent ${scrolled
                    ? 'bg-background/70 backdrop-blur-xl shadow-xl shadow-accent/5 py-3'
                    : 'bg-background py-6 shadow-none'
                    }`}
            >
                <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="group flex items-center gap-1">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="text-xl md:text-2xl font-bold tracking-tighter flex items-center"
                        >
                            MY<span className="text-accent group-hover:text-primary transition-colors duration-300">STORE</span>
                        </motion.div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-6 lg:gap-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="nav-link-item relative text-sm font-semibold hover:text-primary transition-colors group py-1"
                            >
                                {link.name}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                            </Link>
                        ))}

                        {/* Desktop Categories Dropdown */}
                        <div className="nav-link-item relative group/cat py-1">
                            <button className="text-sm font-semibold hover:text-primary transition-all flex items-center gap-1 tracking-wider">
                                Categories <ChevronDown className="w-4 h-4 group-hover/cat:rotate-180 transition-all duration-500" />
                            </button>

                            {/* Dropdown Container */}
                            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 pointer-events-none group-hover/cat:opacity-100 group-hover/cat:pointer-events-auto transition-all duration-500 z-50">
                                <div className="bg-background border border-accent/10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] rounded-[2rem] p-4 min-w-[500px] backdrop-blur-xl">
                                    <div className="grid grid-cols-2 gap-2">
                                        {categories.length > 0 ? (
                                            categories.map((cat, idx) => (
                                                <Link
                                                    key={cat.id}
                                                    href={`/category/${cat.slug}`}
                                                    className="flex items-center gap-4 p-4 hover:bg-secondary/30 rounded-2xl transition-all duration-300 group/item"
                                                >
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-bold text-accent italic group-hover/item:text-primary transition-colors">{cat.name}</span>
                                                        <span className="text-[10px] text-accent/40 font-medium">Nilgiri Highlands</span>
                                                    </div>
                                                </Link>
                                            ))
                                        ) : (
                                            <div className="col-span-2 py-8 text-center text-accent/40 text-xs font-bold uppercase tracking-widest">
                                                Loading Collections...
                                            </div>
                                        )}
                                    </div>

                                    {/* Footer of dropdown */}
                                    <div className="mt-4 pt-4 border-t border-accent/5 flex justify-between items-center px-4">
                                        <p className="text-[10px] font-bold text-accent/30 uppercase tracking-[0.2em]">Curated Nilgiri Selection</p>
                                        <Link href="/shop" className="text-[10px] font-bold text-primary hover:underline uppercase tracking-widest">Shop All</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </nav>

                    {/* Icons */}
                    <div className="flex items-center gap-3 md:gap-5">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 hover:bg-secondary/20 rounded-full transition-colors hidden sm:block"
                            aria-label="Search"
                        >
                            <Search className="w-5 h-5" />
                        </motion.button>

                        {/* Profile/Auth */}
                        <div className="relative group/profile">
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setIsProfileOpen(!isProfileOpen)}
                                className="p-2 hover:bg-secondary/20 rounded-full transition-colors hidden sm:flex items-center gap-2"
                                aria-label="Profile"
                            >
                                {session ? (
                                    <div className="flex items-center gap-2">
                                        {session.user.image ? (
                                            <img src={session.user.image} alt={session.user.name || "User"} className="w-6 h-6 rounded-full border border-primary/20" />
                                        ) : (
                                            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary italic">
                                                {session.user.name?.[0]?.toUpperCase() || "U"}
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <User className="w-5 h-5" />
                                )}
                            </motion.button>

                            <div className={`absolute top-full right-0 pt-4 transition-all duration-300 w-64 ${isProfileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                                <div className="bg-background border border-accent/10 shadow-2xl rounded-2xl p-4 overflow-hidden">
                                    {session ? (
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3 pb-4 border-b border-accent/5">
                                                {session.user.image ? (
                                                    <img src={session.user.image} alt={session.user.name || "User"} className="w-10 h-10 rounded-full" />
                                                ) : (
                                                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                                                        {session.user.name?.[0]?.toUpperCase() || "U"}
                                                    </div>
                                                )}
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-accent truncate max-w-[140px] italic">{session.user.name}</span>
                                                    <span className="text-[10px] text-accent/40 font-medium truncate max-w-[140px]">{session.user.email}</span>
                                                </div>
                                            </div>
                                            <div className="space-y-1">
                                                <Link href="/profile" className="block px-4 py-2 text-sm hover:bg-secondary/30 rounded-xl transition-all font-medium text-accent">Account Details</Link>
                                                <Link href="/orders" className="block px-4 py-2 text-sm hover:bg-secondary/30 rounded-xl transition-all font-medium text-accent">Order History</Link>
                                            </div>
                                            <button
                                                onClick={handleSignOut}
                                                className="w-full mt-2 py-3 bg-accent text-background rounded-xl font-bold text-sm transition-all hover:bg-primary active:scale-[0.98]"
                                            >
                                                Sign Out
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            <div className="text-center space-y-1 pb-2">
                                                <p className="font-bold text-accent italic">Welcome to Store</p>
                                                <p className="text-xs text-accent/40">Sign in to sync your wishlist and cart.</p>
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                                <Link href="/sign-in" className="py-2.5 bg-accent text-background text-center rounded-xl font-bold text-xs hover:bg-accent/90 transition-all">Sign In</Link>
                                                <Link href="/sign-up" className="py-2.5 bg-secondary/30 text-accent text-center rounded-xl font-bold text-xs hover:bg-secondary/50 transition-all">Sign Up</Link>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <Link href="/wishlist" className="relative group" aria-label="Wishlist">
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="p-2 hover:bg-secondary/20 rounded-full transition-colors"
                            >
                                <Heart className="w-5 h-5 group-hover:fill-primary group-hover:text-primary transition-colors" />
                                <span className="absolute top-1 right-1 bg-primary text-background text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-background ring-2 ring-primary/20">0</span>
                            </motion.div>
                        </Link>
                        <Link href="/cart" className="relative group" aria-label="Cart">
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="p-2 hover:bg-secondary/20 rounded-full transition-colors"
                            >
                                <ShoppingCart className="w-5 h-5" />
                                <span className="absolute top-1 right-1 bg-primary text-background text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-background ring-2 ring-primary/20">0</span>
                            </motion.div>
                        </Link>

                        {/* Mobile Hamburger */}
                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            className="p-2 md:hidden hover:bg-secondary/20 rounded-full transition-colors"
                            onClick={() => setIsMenuOpen(true)}
                            aria-label="Open menu"
                        >
                            <Menu className="w-6 h-6" />
                        </motion.button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Sidebar Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <div className="fixed inset-0 z-[200] md:hidden">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                            onClick={() => setIsMenuOpen(false)}
                        />

                        {/* Drawer */}
                        <motion.aside
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="absolute top-0 right-0 h-full w-[320px] bg-background shadow-2xl flex flex-col"
                        >
                            {/* Drawer Header */}
                            <div className="p-6 border-b border-secondary/50 flex items-center justify-between bg-secondary/5">
                                <span className="font-display font-bold text-2xl tracking-tight text-accent italic">Menu</span>
                                <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="p-2 hover:bg-secondary/80 rounded-full transition-colors"
                                >
                                    <X className="w-6 h-6 text-accent" />
                                </motion.button>
                            </div>

                            {/* Drawer Content */}
                            <nav className="flex-1 overflow-y-auto py-8">
                                {/* Main Links */}
                                <div className="px-8 mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-accent/30">Navigation</div>
                                <div className="mb-10 flex flex-col">
                                    {navLinks.map((link, i) => (
                                        <motion.div
                                            initial={{ x: 20, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ delay: 0.1 * i }}
                                            key={link.name}
                                        >
                                            <Link
                                                href={link.href}
                                                onClick={() => setIsMenuOpen(false)}
                                                className="px-8 py-4 text-xl font-bold text-accent hover:bg-primary/5 hover:text-primary transition-all flex items-center justify-between group"
                                            >
                                                {link.name}
                                                <ChevronDown className="w-4 h-4 -rotate-90 opacity-0 group-hover:opacity-100 transition-all" />
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Category Links */}
                                <div className="px-8 mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-accent/30">Curated Collections</div>
                                <div className="flex flex-col">
                                    {categories.map((cat, i) => (
                                        <motion.div
                                            initial={{ x: 20, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ delay: 0.1 * (navLinks.length + i) }}
                                            key={cat.id}
                                        >
                                            <Link
                                                href={`/category/${cat.slug}`}
                                                onClick={() => setIsMenuOpen(false)}
                                                className="px-8 py-3 text-base font-medium text-accent/60 hover:text-primary transition-colors flex items-center gap-2"
                                            >
                                                <span className="w-1.5 h-1.5 rounded-full bg-accent/10" />
                                                {cat.name}
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>
                            </nav>

                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="p-8 border-t border-secondary/50 bg-secondary/5 space-y-6"
                            >
                                <Link
                                    href="/wishlist"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="flex items-center gap-3 w-full py-4 px-6 bg-secondary/30 text-accent rounded-2xl font-bold transition-all hover:bg-secondary/50 active:scale-[0.98] shadow-sm"
                                >
                                    <Heart className="w-5 h-5" />
                                    Wishlist (0)
                                </Link>
                                {session ? (
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-4 p-4 bg-accent/5 rounded-2xl border border-accent/10">
                                            {session.user.image ? (
                                                <img src={session.user.image} alt={session.user.name || "User"} className="w-12 h-12 rounded-full shadow-lg" />
                                            ) : (
                                                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl italic border border-primary/30">
                                                    {session.user.name?.[0]?.toUpperCase() || "U"}
                                                </div>
                                            )}
                                            <div className="flex flex-col">
                                                <span className="font-bold text-accent italic">{session.user.name}</span>
                                                <span className="text-xs text-accent/40">{session.user.email}</span>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-3">
                                            <Link
                                                href="/profile"
                                                onClick={() => setIsMenuOpen(false)}
                                                className="flex items-center justify-center gap-2 py-4 bg-secondary/20 text-accent rounded-2xl font-bold text-sm hover:bg-secondary/30 transition-all"
                                            >
                                                Profile
                                            </Link>
                                            <button
                                                onClick={() => {
                                                    handleSignOut();
                                                    setIsMenuOpen(false);
                                                }}
                                                className="flex items-center justify-center gap-2 py-4 bg-accent text-background rounded-2xl font-bold text-sm hover:bg-primary transition-all shadow-lg shadow-accent/20"
                                            >
                                                Sign Out
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 gap-3">
                                        <Link
                                            href="/sign-in"
                                            onClick={() => setIsMenuOpen(false)}
                                            className="flex flex-col items-center justify-center gap-2 py-4 bg-accent text-background rounded-2xl font-bold transition-all hover:opacity-90 active:scale-[0.98] shadow-lg shadow-accent/20"
                                        >
                                            <User className="w-5 h-5" />
                                            <span className="text-xs">Sign In</span>
                                        </Link>
                                        <Link
                                            href="/cart"
                                            onClick={() => setIsMenuOpen(false)}
                                            className="flex flex-col items-center justify-center gap-2 py-4 bg-primary text-background rounded-2xl font-bold transition-all hover:opacity-90 active:scale-[0.98] shadow-lg shadow-primary/20"
                                        >
                                            <ShoppingCart className="w-5 h-5" />
                                            <span className="text-xs">Cart (0)</span>
                                        </Link>
                                    </div>
                                )}
                            </motion.div>
                        </motion.aside>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}

