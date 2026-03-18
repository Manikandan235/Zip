'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    ShoppingBag,
    Users,
    ShoppingCart,
    Tag,
    Settings,
    LogOut,
    X
} from 'lucide-react';
import { cn } from '@/utils/cn';

import { signOut } from '@/db/auth-client';
import { useRouter } from 'next/navigation';

const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { name: 'Products', icon: ShoppingBag, href: '/dashboard/products' },
    { name: 'Categories', icon: Tag, href: '/dashboard/categories' },
    { name: 'Orders', icon: ShoppingCart, href: '/dashboard/orders' },
    { name: 'Customers', icon: Users, href: '/dashboard/users' },
    { name: 'Profile', icon: Users, href: '/profile' }, // Link to main profile page
    { name: 'Settings', icon: Settings, href: '/dashboard/settings' },
];

interface SidebarProps {
    isOpen: boolean;
    setIsOpen: (value: boolean) => void;
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();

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
        <aside className={cn(
            "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-secondary/30 flex flex-col transition-all duration-300 shadow-sm lg:static lg:translate-x-0 h-screen",
            isOpen ? "translate-x-0" : "-translate-x-full"
        )}>
            <div className="p-6 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="relative w-10 h-10 transition-transform group-hover:scale-110">
                        <Image
                            src="/images/sagar-logo.png"
                            alt="Sagar Logo"
                            fill
                            className="object-contain"
                        />
                    </div>
                    <span className="text-xl font-bold text-accent brand-text">Sagar Admin</span>
                </Link>
                <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-secondary/50 rounded-full lg:hidden"
                >
                    <X className="w-5 h-5 text-accent/60" />
                </button>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setIsOpen(false)}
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
                <button 
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 w-full text-accent/60 hover:bg-red-50 hover:text-red-500 rounded-xl transition-all duration-200 group"
                >
                    <LogOut className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </aside>
    );
}

