'use client';

import { Bell, Search, User } from 'lucide-react';

export default function TopNav() {
    return (
        <header className="h-20 bg-white border-b border-secondary/30 flex items-center justify-between px-8 sticky top-0 z-20 shadow-sm">
            <div className="flex items-center gap-4 bg-secondary/30 px-4 py-2 rounded-full w-96 border border-secondary/50 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                <Search className="w-4 h-4 text-accent/40" />
                <input
                    type="text"
                    placeholder="Search anything..."
                    className="bg-transparent border-none outline-none text-sm w-full text-accent placeholder:text-accent/30"
                />
            </div>

            <div className="flex items-center gap-6">
                <button className="relative p-2 text-accent/60 hover:bg-secondary/50 rounded-full transition-all">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-primary border-2 border-white rounded-full"></span>
                </button>

                <div className="h-8 w-[1px] bg-secondary/30 mx-2"></div>

                <button className="flex items-center gap-3 pl-2 pr-1 py-1 hover:bg-secondary/30 rounded-full transition-all group">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold text-accent leading-none">Admin User</p>
                        <p className="text-xs text-accent/50">Store Manager</p>
                    </div>
                    <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-accent border-2 border-primary/20 group-hover:border-primary/50 transition-all">
                        <User className="w-6 h-6" />
                    </div>
                </button>
            </div>
        </header>
    );
}
