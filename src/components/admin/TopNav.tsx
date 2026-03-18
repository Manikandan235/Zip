'use client';

import { Bell, Search, User, Menu, LogOut } from 'lucide-react';
import { useSession, signOut } from '@/db/auth-client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface TopNavProps {
    onMenuClick: () => void;
}

export default function TopNav({ onMenuClick }: TopNavProps) {
    const { data: session } = useSession();
    const router = useRouter();
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const handleLogout = async () => {
        await signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push('/');
                    router.refresh();
                }
            }
        });
    };

    return (
        <header className="h-20 bg-white border-b border-secondary/30 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20 shadow-sm">
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="p-2 hover:bg-secondary/50 rounded-full lg:hidden"
                >
                    <Menu className="w-5 h-5 text-accent/60" />
                </button>

                <div className="hidden sm:flex items-center gap-4 bg-secondary/30 px-4 py-2 rounded-full w-48 md:w-96 border border-secondary/50 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                    <Search className="w-4 h-4 text-accent/40" />
                    <input
                        type="text"
                        placeholder="Search anything..."
                        className="bg-transparent border-none outline-none text-sm w-full text-accent placeholder:text-accent/30"
                    />
                </div>

                <button className="sm:hidden p-2 text-accent/60 hover:bg-secondary/50 rounded-full">
                    <Search className="w-5 h-5" />
                </button>
            </div>

            <div className="flex items-center gap-2 md:gap-6">
                <button className="relative p-2 text-accent/60 hover:bg-secondary/50 rounded-full transition-all">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-primary border-2 border-white rounded-full"></span>
                </button>

                <div className="h-8 w-[1px] bg-secondary/30 mx-1 md:mx-2"></div>

                <div className="relative">
                    <button 
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className="flex items-center gap-3 pl-2 pr-1 py-1 hover:bg-secondary/30 rounded-full transition-all group"
                    >
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-semibold text-accent leading-none">{session?.user?.name || 'Admin User'}</p>
                            <p className="text-xs text-accent/50">{(session?.user as any)?.role || 'Store Manager'}</p>
                        </div>
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-secondary rounded-full flex items-center justify-center text-accent border-2 border-primary/20 group-hover:border-primary/50 transition-all overflow-hidden">
                            {session?.user?.image ? (
                                <img src={session.user.image} alt="User" className="w-full h-full object-cover" />
                            ) : (
                                <User className="w-4 h-4 md:w-6 md:h-6" />
                            )}
                        </div>
                    </button>

                    {isProfileOpen && (
                        <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-secondary/30 rounded-xl shadow-xl overflow-hidden py-1">
                            <div className="px-4 py-2 border-b border-secondary/20 block sm:hidden">
                                <p className="text-sm font-bold text-accent">{session?.user?.name}</p>
                                <p className="text-xs text-accent/40">{(session?.user as any)?.role}</p>
                            </div>
                            <button 
                                onClick={() => router.push('/profile')}
                                className="w-full text-left px-4 py-2 text-sm text-accent hover:bg-secondary/30 transition-colors flex items-center gap-2"
                            >
                                <User className="w-4 h-4" />
                                My Profile
                            </button>
                            <button 
                                onClick={handleLogout}
                                className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors flex items-center gap-2"
                            >
                                <LogOut className="w-4 h-4" />
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
