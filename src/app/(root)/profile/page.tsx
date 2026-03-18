'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { User, Package, Heart, Settings, LogOut, ArrowRight, Sparkles, ShoppingBag, Loader2, LayoutDashboard } from 'lucide-react';
import { useSession, signOut } from '@/db/auth-client';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
    const { data: session, isPending } = useSession();
    const router = useRouter();

    const handleSignOut = async () => {
        await signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push('/');
                    router.refresh();
                },
            },
        });
    };

    if (isPending) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center bg-background">
                <div className="flex flex-col items-center gap-4">
                    <div className="relative">
                        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Sparkles className="w-6 h-6 text-primary animate-pulse" />
                        </div>
                    </div>
                    <p className="text-accent/60 font-medium animate-pulse uppercase tracking-[0.2em] text-xs">Loading your profile</p>
                </div>
            </div>
        );
    }

    if (!session) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center px-4 pt-40 pb-20 bg-background">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-md w-full text-center space-y-10"
                >
                    <div className="relative inline-block">
                        <div className="w-32 h-32 bg-secondary/30 rounded-[2.5rem] flex items-center justify-center mb-8 mx-auto rotate-12 transition-transform hover:rotate-0 duration-500">
                            <User className="w-16 h-16 text-accent -rotate-12 group-hover:rotate-0 transition-transform duration-500" />
                        </div>
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                rotate: [0, 15, -15, 0]
                            }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="absolute -top-3 -right-3 w-12 h-12 bg-primary text-background rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/40 border-4 border-background"
                        >
                            <Sparkles className="w-6 h-6" />
                        </motion.div>
                    </div>

                    <div className="space-y-4">
                        <h1 className="text-5xl font-bold text-accent tracking-tighter brand-text italic">
                            Your <span className="text-primary">Journey</span> Starts Here
                        </h1>
                        <p className="text-accent/60 text-lg font-medium leading-relaxed">
                            Sign in to unlock personalized experiences, track your premium orders, and access exclusive member benefits.
                        </p>
                    </div>

                    <div className="flex flex-col gap-4">
                        <Link
                            href="/sign-in"
                            className="w-full py-5 bg-accent text-background rounded-2xl font-bold hover:bg-primary transition-all shadow-2xl shadow-accent/20 flex items-center justify-center gap-3 group group active:scale-[0.98]"
                        >
                            <span className="text-lg">Sign In to Account</span>
                            <LogOut className="w-5 h-5 rotate-180 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            href="/sign-up"
                            className="w-full py-5 border-2 border-accent/10 text-accent rounded-2xl font-bold hover:bg-accent/5 hover:border-accent/30 transition-all flex items-center justify-center gap-3 group active:scale-[0.98]"
                        >
                            <span className="text-lg">Join the Club</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="pt-12 grid grid-cols-3 gap-8 border-t border-accent/5">
                        <div className="flex flex-col items-center gap-3 group cursor-help">
                            <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                <Package className="w-6 h-6 text-accent group-hover:text-primary transition-colors" />
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent/40 text-center">Live Tracking</span>
                        </div>
                        <div className="flex flex-col items-center gap-3 group cursor-help">
                            <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                <Heart className="w-6 h-6 text-accent group-hover:text-primary transition-colors" />
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent/40 text-center">Wishlist Sync</span>
                        </div>
                        <div className="flex flex-col items-center gap-3 group cursor-help">
                            <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                <ShoppingBag className="w-6 h-6 text-accent group-hover:text-primary transition-colors" />
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent/40 text-center">Quick Checkout</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        );
    }

    const userRole = (session.user as any).role || 'Member';

    const menuItems = [
        { icon: User, label: 'Profile Overview', active: true },
        ...(userRole === 'admin' ? [{ icon: LayoutDashboard, label: 'Admin Dashboard', active: false, href: '/dashboard' }] : []),
        { icon: Package, label: 'Order History', active: false },
        { icon: Heart, label: 'My Wishlist', active: false },
        { icon: Settings, label: 'Preferences', active: false },
    ];

    return (
        <div className="min-h-screen bg-background pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Sidebar Card */}
                    <aside className="w-full lg:w-80 shrink-0">
                        <div className="bg-background border border-accent/10 rounded-[2.5rem] p-8 space-y-10 sticky top-32 shadow-2xl shadow-accent/5">
                            <div className="space-y-6 text-center lg:text-left">
                                <div className="relative inline-block lg:block">
                                    <div className="w-32 h-32 lg:w-24 lg:h-24 bg-primary/10 rounded-[2rem] flex items-center justify-center text-primary text-3xl font-bold uppercase overflow-hidden border-4 border-primary/20 mx-auto lg:mx-0">
                                        {session.user.image ? (
                                            <img src={session.user.image} alt={session.user.name || "User"} className="w-full h-full object-cover" />
                                        ) : (
                                            (session.user.name || "U")[0]
                                        )}
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 lg:bottom-1 lg:left-20 w-8 h-8 bg-accent text-background rounded-xl flex items-center justify-center shadow-lg border-2 border-background">
                                        <Sparkles className="w-4 h-4" />
                                    </div>
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-accent tracking-tight truncate italic">{session.user.name || "Valued Customer"}</h2>
                                    <p className="text-sm text-accent/40 font-medium truncate mb-2">{session.user.email}</p>
                                    <span className={`inline-flex items-center px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${userRole === 'admin'
                                        ? 'bg-primary text-background shadow-lg shadow-primary/20'
                                        : 'bg-accent/5 text-accent border border-accent/10'
                                        }`}>
                                        {userRole}
                                    </span>
                                </div>
                            </div>

                            <nav className="space-y-2">
                                {menuItems.map((item) => {
                                    const content = (
                                        <>
                                            <item.icon className={`w-5 h-5 ${item.active ? 'text-primary' : 'group-hover:text-primary transition-colors'}`} />
                                            <span className="text-sm">{item.label}</span>
                                        </>
                                    );
                                    const className = `w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all group ${item.active
                                        ? 'bg-accent text-background font-bold shadow-xl shadow-accent/20 translate-x-1'
                                        : 'text-accent/60 hover:bg-secondary/20 hover:text-accent'
                                        }`;

                                    if (item.href) {
                                        return (
                                            <Link key={item.label} href={item.href} className={className}>
                                                {content}
                                            </Link>
                                        );
                                    }

                                    return (
                                        <button
                                            key={item.label}
                                            className={className}
                                        >
                                            {content}
                                        </button>
                                    );
                                })}

                                <div className="pt-6 mt-6 border-t border-accent/5">
                                    <button
                                        onClick={handleSignOut}
                                        className="w-full flex items-center gap-4 px-6 py-4 text-red-500/60 hover:text-red-500 hover:bg-red-50/50 rounded-2xl transition-all group"
                                    >
                                        <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                                        <span className="text-sm font-bold">Sign Out</span>
                                    </button>
                                </div>
                            </nav>
                        </div>
                    </aside>

                    {/* Main Content Area */}
                    <main className="flex-1 space-y-8">
                        {/* Welcome Banner */}
                        <div className="bg-accent rounded-[3rem] p-10 lg:p-14 text-background relative overflow-hidden shadow-2xl shadow-accent/20 group">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-700" />
                            <div className="relative z-10 space-y-4">
                                <h1 className="text-4xl lg:text-5xl font-bold tracking-tighter brand-text italic">
                                    Welcome Back, <span className="text-primary">{session.user.name?.split(' ')[0] || 'User'}</span>
                                </h1>
                                <p className="text-background/70 text-lg font-medium max-w-lg">
                                    It&apos;s a great day to explore our latest premium Nilgiri collections. Your loyalty is what keeps us growing.
                                </p>
                            </div>
                        </div>

                        {/* Details Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-background border border-accent/10 rounded-[2.5rem] p-8 space-y-6 hover:shadow-xl hover:shadow-accent/5 transition-all">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-xl font-bold text-accent italic">Personal Details</h3>
                                </div>
                                <div className="space-y-4">
                                    <div className="p-4 bg-secondary/10 rounded-2xl border border-transparent hover:border-accent/10 transition-all">
                                        <label className="text-[10px] uppercase tracking-[0.2em] text-accent/40 font-bold block mb-1">Full Name</label>
                                        <p className="text-accent font-bold text-lg">{session.user.name || "Not provided"}</p>
                                    </div>
                                    <div className="p-4 bg-secondary/10 rounded-2xl border border-transparent hover:border-accent/10 transition-all">
                                        <label className="text-[10px] uppercase tracking-[0.2em] text-accent/40 font-bold block mb-1">Email Address</label>
                                        <p className="text-accent font-bold text-lg">{session.user.email}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-background border border-accent/10 rounded-[2.5rem] p-8 space-y-6 hover:shadow-xl hover:shadow-accent/5 transition-all">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                        <Sparkles className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-xl font-bold text-accent italic">Membership Status</h3>
                                </div>
                                <div className="space-y-4">
                                    <div className="p-4 bg-secondary/10 rounded-2xl border border-transparent hover:border-accent/10 transition-all">
                                        <label className="text-[10px] uppercase tracking-[0.2em] text-accent/40 font-bold block mb-1">Account Created</label>
                                        <p className="text-accent font-bold text-lg">{new Date(session.user.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                                    </div>
                                    <div className="p-4 bg-secondary/10 rounded-2xl border border-transparent hover:border-accent/10 transition-all">
                                        <label className="text-[10px] uppercase tracking-[0.2em] text-accent/40 font-bold block mb-1">Verification Status</label>
                                        <div className="flex items-center gap-2 mt-1">
                                            <div className={`w-2 h-2 rounded-full ${session.user.emailVerified ? 'bg-green-500' : 'bg-yellow-500'}`} />
                                            <p className="text-accent font-bold text-lg">{session.user.emailVerified ? 'Verified Account' : 'Pending Verification'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Activity / Empty State */}
                        <div className="bg-background border border-accent/10 rounded-[2.5rem] p-10 text-center space-y-6 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative z-10 py-10">
                                <div className="w-20 h-20 bg-secondary/20 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500">
                                    <ShoppingBag className="w-10 h-10 text-accent/20" />
                                </div>
                                <h3 className="text-2xl font-bold text-accent italic mb-2">Ready to start shopping?</h3>
                                <p className="text-accent/40 font-medium max-w-sm mx-auto mb-8">
                                    Your personal store experience is ready. Explore our premium chocolates, oils, and treats.
                                </p>
                                <Link
                                    href="/shop"
                                    className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-background rounded-2xl font-bold hover:bg-primary transition-all shadow-xl shadow-accent/10 active:scale-95"
                                >
                                    Browse Collections
                                </Link>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}
