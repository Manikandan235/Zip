import {
    ShoppingCart,
    Users,
    DollarSign,
    Box,
    ArrowUpRight,
    ArrowDownRight,
    Clock,
    ShoppingBag,
    Tag,
    Settings,
    Layers
} from 'lucide-react';
import Link from 'next/link';
import { db } from "@/db";
import { products, categories, user } from "@/db/schema";
import { count, desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
    // Fetch real-time data from DB
    const [productCountResult] = await db.select({ value: count() }).from(products);
    const [categoryCountResult] = await db.select({ value: count() }).from(categories);
    const [userCountResult] = await db.select({ value: count() }).from(user);

    const latestProducts = await db.select().from(products).orderBy(desc(products.createdAt)).limit(4);

    const stats = [
        { name: 'Total Revenue', value: '₹1,45,231.00', change: '+12.5%', trend: 'up', icon: DollarSign, color: 'bg-emerald-50 text-emerald-600' },
        { name: 'Categories', value: categoryCountResult.value.toString(), change: '+2', trend: 'up', icon: Layers, color: 'bg-blue-50 text-blue-600' },
        { name: 'Hill Club Members', value: userCountResult.value.toLocaleString(), change: '+12', trend: 'up', icon: Users, color: 'bg-orange-50 text-orange-600' },
        { name: 'Stock Items', value: productCountResult.value.toString(), change: '+12', trend: 'up', icon: Box, color: 'bg-purple-50 text-purple-600' },
    ];

    const recentOrders = [
        { id: '#SN-2024-001', customer: 'Rohan Sharma', date: 'Feb 14, 2024', amount: '₹1,250.00', status: 'Delivered' },
        { id: '#SN-2024-002', customer: 'Priya Patel', date: 'Feb 14, 2024', amount: '₹3,450.00', status: 'Processing' },
        { id: '#SN-2024-003', customer: 'Arjun Verma', date: 'Feb 13, 2024', amount: '₹890.00', status: 'Shipped' },
        { id: '#SN-2024-004', customer: 'Ananya Iyer', date: 'Feb 13, 2024', amount: '₹2,100.00', status: 'Delivered' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl md:text-3xl font-bold text-accent brand-text">Vanakkam, Sagar Admin</h1>
                <p className="text-xs md:text-sm text-accent/80">Managing the legacy of Nilgiri treasures since 1967.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="bg-white p-6 rounded-3xl border border-secondary/30 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-2xl ${stat.color}`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <div className={`flex items-center gap-1 text-sm font-medium ${stat.trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
                                {stat.change}
                                {stat.trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                            </div>
                        </div>
                        <div>
                            <p className="text-sm text-accent/80 font-medium">{stat.name}</p>
                            <p className="text-2xl font-bold text-accent">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Navigation */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-accent">Inventory Management</h2>
                    <Link href="/dashboard/products/new" className="text-xs font-bold bg-primary text-background px-4 py-2 rounded-xl hover:bg-accent transition-all">
                        + Add Product
                    </Link>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {[
                        { name: 'Oils & Extracts', icon: ShoppingBag, href: '/dashboard/products', color: 'bg-primary/10 text-primary' },
                        { name: 'Tea & Coffee', icon: Tag, href: '/dashboard/categories', color: 'bg-secondary/50 text-accent/70' },
                        { name: 'Online Orders', icon: ShoppingCart, href: '/dashboard/orders', color: 'bg-accent/5 text-accent/70' },
                        { name: 'Customers', icon: Users, href: '/dashboard/users', color: 'bg-secondary/30 text-accent/70' },
                        { name: 'Store Settings', icon: Settings, href: '/dashboard/settings', color: 'bg-secondary/20 text-accent/70' },
                    ].map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="bg-white p-6 rounded-3xl border border-secondary/30 shadow-sm hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-center group"
                        >
                            <div className={`w-12 h-12 rounded-2xl ${item.color} flex items-center justify-center mx-auto mb-4 transition-transform group-hover:rotate-12`}>
                                <item.icon className="w-6 h-6" />
                            </div>
                            <span className="font-bold text-accent group-hover:text-primary transition-colors text-sm">{item.name}</span>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Orders Table */}
                <div className="lg:col-span-2 bg-white rounded-3xl border border-secondary/30 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-secondary/10 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-accent">Latest Shipments</h2>
                        <button className="text-primary font-semibold text-sm hover:underline">View all</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-secondary/10 text-accent/80 text-xs uppercase tracking-wider">
                                    <th className="px-6 py-4 font-semibold">Order ID</th>
                                    <th className="px-6 py-4 font-semibold">Customer</th>
                                    <th className="px-6 py-4 font-semibold">Date</th>
                                    <th className="px-6 py-4 font-semibold">Amount</th>
                                    <th className="px-6 py-4 font-semibold">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-secondary/10">
                                {recentOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-secondary/5 transition-colors">
                                        <td className="px-6 py-4 text-sm font-medium text-accent">{order.id}</td>
                                        <td className="px-6 py-4 text-sm text-accent/70">{order.customer}</td>
                                        <td className="px-6 py-4 text-sm text-accent/70">{order.date}</td>
                                        <td className="px-6 py-4 text-sm font-semibold text-accent">{order.amount}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700' :
                                                order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                                                    'bg-orange-100 text-orange-700'
                                                }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Quick Actions / Activity */}
                <div className="bg-white rounded-3xl border border-secondary/30 shadow-sm p-6 line-clamp-10">
                    <h2 className="text-xl font-bold text-accent mb-6">Mountain Fresh Updates</h2>
                    <div className="space-y-6">
                        {latestProducts.length > 0 ? (
                            latestProducts.map((p, i) => (
                                <div key={p.id} className="flex gap-4">
                                    <div className="relative">
                                        <div className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center">
                                            <Box className="w-5 h-5 text-accent/70" />
                                        </div>
                                        {i !== latestProducts.length - 1 && <div className="absolute top-10 left-5 w-[2px] h-6 bg-secondary/20"></div>}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm text-accent font-medium leading-tight">Product Added: {p.name}</p>
                                        <p className="text-xs text-accent/70 mt-1">₹{p.price}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-accent/70 text-sm">No recent updates.</div>
                        )}
                    </div>
                    <Link href="/dashboard/products" className="block w-full text-center mt-8 py-3 bg-secondary/50 text-accent font-bold rounded-2xl hover:bg-secondary transition-all">
                        View All Inventory
                    </Link>
                </div>
            </div>
        </div>
    );
}

