'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    ShoppingBag,
    Users,
    ShoppingCart,
    Tag,
    Settings,
    LogOut
} from 'lucide-react';
import { cn } from '@/utils/cn';

const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { name: 'Products', icon: ShoppingBag, href: '/products' },
    { name: 'Categories', icon: Tag, href: '/categories' },
    { name: 'Orders', icon: ShoppingCart, href: '/orders' },
    { name: 'Customers', icon: Users, href: '/users' },
    { name: 'Settings', icon: Settings, href: '/settings' },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 bg-white border-r border-secondary/30 h-screen sticky top-0 flex flex-col transition-all duration-300 shadow-sm">
            <div className="p-6">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-background font-bold text-xl transition-transform group-hover:scale-110">
                        M
                    </div>
                    <span className="text-xl font-bold text-accent brand-text">MyStore Admin</span>
                </Link>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                                isActive
                                    ? "bg-primary text-background shadow-md shadow-primary/20"
                                    : "text-accent/60 hover:bg-secondary/50 hover:text-accent"
                            )}
                        >
                            <item.icon className={cn(
                                "w-5 h-5 transition-transform group-hover:scale-110",
                                isActive ? "text-background" : "text-accent/60 group-hover:text-accent"
                            )} />
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-secondary/30">
                <button className="flex items-center gap-3 px-4 py-3 w-full text-accent/60 hover:bg-red-50 hover:text-red-500 rounded-xl transition-all duration-200 group">
                    <LogOut className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </aside>
    );
}
