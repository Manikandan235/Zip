'use client';

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { gsap, useGSAP } from "@/utils/gsap";
import { ShoppingCart, User, Menu, X, Search, ChevronDown, Heart, Droplets, Coffee, Cookie, Sparkles, Leaf, Home, LayoutGrid } from "lucide-react";
import type { Category } from "@/db/schema";
import ScrollReveal from "@/components/ui/ScrollReveal";

import { useSession, signOut } from "@/db/auth-client";

import { useRouter } from "next/navigation";

interface HeaderProps {
    initialCategories: Category[];
}

import { useStore } from "@/lib/store";

export default function HeaderClient({ initialCategories = [] }: HeaderProps) {
    const { data: session } = useSession();
    const router = useRouter();
    const { cart, wishlist } = useStore();
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const wishlistCount = wishlist.length;

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [categories, setCategories] = useState<Category[]>(initialCategories);
    const headerRef = useRef<HTMLElement>(null);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [isMounted, setIsMounted] = useState(false);
    
    useEffect(() => {
        setIsMounted(true);
        
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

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
        if (initialCategories && initialCategories.length > 0) {
            setCategories(initialCategories);
        } else {
            // Only fetch if initialCategories wasn't provided
            import('@/services/categories').then(({ getCategories }) => {
                getCategories().then(({ data }) => {
                    if (data) setCategories(data);
                });
            });
        }
    }, [initialCategories]);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isMenuOpen || isCategoryMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMenuOpen, isCategoryMenuOpen]);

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
                    <Link href="/" className="group flex items-center gap-2">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="flex items-center gap-3"
                        >
                            <div className="relative w-10 h-10 md:w-12 md:h-12">
                                <Image
                                    src="/images/sagar-logo.png"
                                    alt="Sagar Logo"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-base md:text-lg font-bold tracking-tighter text-accent leading-none">
                                    SAGAR <span className="text-primary italic">NILGIRI</span>
                                </span>
                                <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-accent/40 leading-none mt-1">
                                    Products
                                </span>
                            </div>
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
                            <button className="text-sm font-semibold hover:text-primary transition-all flex items-center gap-1 tracking-wider cursor-pointer">
                                Categories <ChevronDown className="w-4 h-4 group-hover/cat:rotate-180 transition-all duration-500" />
                            </button>

                            {/* Dropdown Container */}
                            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 pointer-events-none group-hover/cat:opacity-100 group-hover/cat:pointer-events-auto transition-all duration-500 z-50 transform translate-y-2 group-hover/cat:translate-y-0">
                                <div className="bg-background/95 backdrop-blur-2xl border border-accent/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.2)] rounded-[2rem] p-4 min-w-[320px]">
                                    <div className="space-y-1">
                                        {categories.length > 0 ? (
                                            categories.map((cat, i) => {
                                                const Icon = cat.slug?.includes('oil') ? Droplets :
                                                    cat.slug?.includes('chocolate') ? Cookie :
                                                        cat.slug?.includes('tea') || cat.slug?.includes('coffee') ? Coffee :
                                                            cat.slug?.includes('spice') ? Sparkles : Leaf;

                                                return (
                                                    <Link
                                                        key={cat.id}
                                                        href={`/category/${cat.slug}`}
                                                        className="flex items-center gap-4 px-4 py-4 hover:bg-primary/5 rounded-2xl transition-all duration-300 group/item relative overflow-hidden"
                                                    >
                                                        {/* Hover Background Accent */}
                                                        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-500" />

                                                        <div className="relative z-10 w-10 h-10 rounded-xl bg-accent/5 flex items-center justify-center group-hover/item:bg-primary/20 group-hover/item:scale-110 transition-all duration-500">
                                                            <Icon className="w-5 h-5 text-accent group-hover/item:text-primary" />
                                                        </div>

                                                        <div className="relative z-10 flex flex-col">
                                                            <span className="text-sm font-bold text-accent group-hover/item:text-primary transition-colors tracking-tight">{cat.name}</span>
                                                            <span className="text-[10px] text-accent/40 font-medium tracking-wide uppercase truncate max-w-[180px]">{cat.description}</span>
                                                        </div>

                                                        <div className="ml-auto relative z-10 opacity-0 group-hover/item:opacity-100 transform translate-x-2 group-hover/item:translate-x-0 transition-all duration-500">
                                                            <ChevronDown className="w-4 h-4 -rotate-90 text-primary" />
                                                        </div>
                                                    </Link>
                                                );
                                            })
                                        ) : (
                                            <div className="p-8 text-center">
                                                <p className="text-xs text-accent/30 font-bold uppercase tracking-widest">No categories found</p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Footer of dropdown */}
                                    <div className="mt-4 pt-4 border-t border-accent/5 px-2 flex items-center justify-between">
                                        <span className="text-[9px] font-bold text-accent/30 uppercase tracking-[0.2em]">Curated Selection</span>
                                        <Link href="/shop" className="text-[10px] font-bold text-primary hover:underline uppercase tracking-widest flex items-center gap-1">
                                            Shop All <ChevronDown className="w-3 h-3 -rotate-90" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </nav>

                    {/* Icons */}
                    <div className="flex items-center gap-1 sm:gap-4 md:gap-6">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setIsSearchOpen(true)}
                            className="p-2 hover:bg-secondary/20 rounded-full transition-colors flex"
                            aria-label="Search"
                        >
                            <Search className="w-5 h-5" />
                        </motion.button>
                        
                        <Link href="/wishlist" className="p-2 hover:bg-secondary/20 rounded-full transition-colors relative hidden sm:block">
                            <Heart className="w-5 h-5" />
                            {wishlistCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-background text-[9px] font-bold rounded-full flex items-center justify-center border border-background">
                                    {wishlistCount}
                                </span>
                            )}
                        </Link>
                        
                        <Link href="/cart" className="p-2 hover:bg-secondary/20 rounded-full transition-colors relative">
                            <ShoppingCart className="w-5 h-5" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-background text-[9px] font-bold rounded-full flex items-center justify-center border border-background">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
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
                                                <p className="font-bold text-accent italic">Welcome to Sagar Nilgiri Products</p>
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
                                    {categories.length > 0 ? (
                                        categories.map((cat, i) => (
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
                                        ))
                                    ) : (
                                        <div className="px-8 py-4 text-xs font-bold text-accent/20 uppercase tracking-widest">No categories</div>
                                    )}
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

            {/* Mobile Category Menu Drawer */}
            <AnimatePresence>
                {isCategoryMenuOpen && (
                    <div className="fixed inset-0 z-[200] md:hidden">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                            onClick={() => setIsCategoryMenuOpen(false)}
                        />

                        {/* Category Drawer */}
                        <motion.aside
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="absolute bottom-0 left-0 right-0 h-[85vh] bg-background rounded-t-[2rem] shadow-2xl flex flex-col overflow-hidden"
                        >
                            {/* Drawer Header */}
                            <div className="p-6 border-b border-secondary/50 flex items-center justify-between bg-secondary/5">
                                <span className="font-display font-bold text-2xl tracking-tight text-accent italic">Categories</span>
                                <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setIsCategoryMenuOpen(false)}
                                    className="p-2 hover:bg-secondary/80 rounded-full transition-colors"
                                >
                                    <X className="w-6 h-6 text-accent" />
                                </motion.button>
                            </div>

                            {/* Drawer Content */}
                            <div className="flex-1 overflow-y-auto p-6">
                                <div className="grid grid-cols-2 gap-4">
                                    {categories.length > 0 ? (
                                        categories.map((cat, i) => {
                                            const Icon = cat.slug?.includes('oil') ? Droplets :
                                                cat.slug?.includes('chocolate') ? Cookie :
                                                    cat.slug?.includes('tea') || cat.slug?.includes('coffee') ? Coffee :
                                                        cat.slug?.includes('spice') ? Sparkles : Leaf;

                                            return (
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.9 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    transition={{ delay: 0.05 * i }}
                                                    key={cat.id}
                                                >
                                                    <Link
                                                        href={`/category/${cat.slug}`}
                                                        onClick={() => setIsCategoryMenuOpen(false)}
                                                        className="flex flex-col items-center justify-center gap-3 p-6 bg-secondary/10 hover:bg-primary/5 rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] border border-transparent hover:border-primary/20 group h-full"
                                                    >
                                                        <div className="w-12 h-12 rounded-full bg-background shadow-lg flex items-center justify-center text-accent group-hover:text-primary transition-colors">
                                                            <Icon className="w-6 h-6" />
                                                        </div>
                                                        <span className="font-bold text-sm text-center text-accent group-hover:text-primary transition-colors">{cat.name}</span>
                                                    </Link>
                                                </motion.div>
                                            )
                                        })
                                    ) : (
                                        <div className="col-span-2 py-12 text-center">
                                            <p className="text-sm font-bold text-accent/30 uppercase tracking-widest">No categories found</p>
                                        </div>
                                    )}
                                </div>
                                <div className="mt-8">
                                    <Link
                                        href="/shop"
                                        onClick={() => setIsCategoryMenuOpen(false)}
                                        className="block w-full py-4 text-center bg-accent text-background rounded-2xl font-bold transition-all hover:bg-accent/90 active:scale-[0.98]"
                                    >
                                        View All Products
                                    </Link>
                                </div>
                            </div>
                        </motion.aside>
                    </div>
                )}
            </AnimatePresence>

            {/* Global Search Overlay - True Full Screen */}
            <AnimatePresence>
                {isSearchOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[500] bg-background flex flex-col px-4 md:px-8"
                    >
                        {/* Header of Search - Full Window */}
                        <div className="flex items-center justify-between py-6 md:py-10">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 relative">
                                    <Image src="/images/sagar-logo.png" alt="Logo" fill className="object-contain" />
                                </div>
                                <span className="text-xl font-bold tracking-tighter text-accent italic">SEARCH</span>
                            </div>
                            <motion.button
                                whileHover={{ scale: 1.1, rotate: 90 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setIsSearchOpen(false)}
                                className="p-3 hover:bg-secondary/20 rounded-full transition-all text-accent"
                            >
                                <X className="w-8 h-8" />
                            </motion.button>
                        </div>
                        
                        <div className="flex-1 flex flex-col justify-center max-w-5xl mx-auto w-full pb-20">
                            <ScrollReveal direction="up" distance={20} delay={0.1}>
                                <form 
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        if(searchQuery.trim()) {
                                            router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
                                            setIsSearchOpen(false);
                                        }
                                    }}
                                    className="relative flex items-center group mb-10"
                                >
                                    <Search className="absolute left-0 w-8 h-8 md:w-12 md:h-12 text-primary group-focus-within:scale-110 transition-transform duration-500" />
                                    <input
                                        autoFocus
                                        type="text"
                                        placeholder="Start typing..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full bg-transparent border-b-4 border-secondary/10 focus:border-primary pl-12 md:pl-20 py-6 md:py-10 text-3xl md:text-7xl font-bold text-accent outline-none placeholder:text-accent/5 transition-all"
                                    />
                                </form>
                                
                                <div className="space-y-8">
                                    <div>
                                        <h3 className="text-xs font-bold text-accent/30 uppercase tracking-[0.3em] mb-6">Popular Collections</h3>
                                        <div className="flex flex-wrap gap-3 md:gap-4">
                                            {['Essential Oil', 'Premium Chocolate', 'Ooty Tea', 'Pure Saffron', 'Spices'].map((tag) => (
                                                <button
                                                    key={tag}
                                                    onClick={() => {
                                                        setSearchQuery(tag);
                                                        router.push(`/shop?q=${encodeURIComponent(tag)}`);
                                                        setIsSearchOpen(false);
                                                    }}
                                                    className="px-6 py-3 md:px-8 md:py-4 rounded-2xl bg-secondary/5 text-sm md:text-base font-bold text-accent hover:bg-primary hover:text-background transition-all hover:scale-105 active:scale-95"
                                                >
                                                    {tag}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <div className="pt-10 border-t border-secondary/5">
                                        <p className="text-sm text-accent/40 font-medium">
                                            Press <span className="px-2 py-1 bg-secondary/10 rounded-md text-accent font-bold">Enter</span> to search the entire Nilgiri catalog.
                                        </p>
                                    </div>
                                </div>
                            </ScrollReveal>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Mobile Bottom Navigation Bar */}
            <nav className="fixed bottom-0 left-0 right-0 z-[190] md:hidden bg-background/80 backdrop-blur-xl border-t border-accent/5 pb-safe block shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.1)]">
                <div className="flex items-center justify-around h-[60px] px-2">
                    <Link href="/" className="flex flex-col items-center justify-center w-full h-full gap-1 text-accent/60 hover:text-primary transition-colors active:scale-95">
                        <Home className="w-5 h-5" />
                        <span className="text-[10px] font-bold">Home</span>
                    </Link>
                    <button
                        onClick={() => setIsSearchOpen(true)}
                        className="flex flex-col items-center justify-center w-full h-full gap-1 text-accent/60 hover:text-primary transition-colors active:scale-95"
                    >
                        <Search className="w-5 h-5" />
                        <span className="text-[10px] font-bold">Search</span>
                    </button>
                    <button
                        onClick={() => setIsCategoryMenuOpen(true)}
                        className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors active:scale-95 ${isCategoryMenuOpen ? 'text-primary' : 'text-accent/60 hover:text-primary'}`}
                    >
                        <LayoutGrid className="w-5 h-5" />
                        <span className="text-[10px] font-bold">Categories</span>
                    </button>
                    <Link href="/wishlist" className="flex flex-col items-center justify-center w-full h-full gap-1 text-accent/60 hover:text-primary transition-colors active:scale-95 relative">
                        <div className="relative">
                            <Heart className="w-5 h-5" />
                            {wishlistCount > 0 && (
                                <span className="absolute -top-1 -right-1.5 w-3.5 h-3.5 bg-primary text-background text-[9px] font-bold rounded-full flex items-center justify-center shadow-sm">{wishlistCount}</span>
                            )}
                        </div>
                        <span className="text-[10px] font-bold">Wishlist</span>
                    </Link>
                    <Link href="/cart" className="flex flex-col items-center justify-center w-full h-full gap-1 text-accent/60 hover:text-primary transition-colors active:scale-95 relative">
                        <div className="relative">
                            <ShoppingCart className="w-5 h-5" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1.5 w-3.5 h-3.5 bg-primary text-background text-[9px] font-bold rounded-full flex items-center justify-center shadow-sm">{cartCount}</span>
                            )}
                        </div>
                        <span className="text-[10px] font-bold">Cart</span>
                    </Link>
                </div>
            </nav>
        </>
    );
}

