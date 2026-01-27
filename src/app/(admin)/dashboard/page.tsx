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
    Settings
} from 'lucide-react';
import Link from 'next/link';

const stats = [
    { name: 'Total Revenue', value: '$45,231.89', change: '+20.1%', trend: 'up', icon: DollarSign, color: 'bg-emerald-50 text-emerald-600' },
    { name: 'Total Orders', value: '356', change: '+12.5%', trend: 'up', icon: ShoppingCart, color: 'bg-blue-50 text-blue-600' },
    { name: 'New Customers', value: '124', change: '-3.2%', trend: 'down', icon: Users, color: 'bg-orange-50 text-orange-600' },
    { name: 'Active Products', value: '48', change: '+2', trend: 'up', icon: Box, color: 'bg-purple-50 text-purple-600' },
];

const recentOrders = [
    { id: '#ORD-1234', customer: 'Alice Johnson', date: 'Oct 14, 2023', amount: '$120.50', status: 'Delivered' },
    { id: '#ORD-1235', customer: 'Bob Smith', date: 'Oct 15, 2023', amount: '$45.00', status: 'Processing' },
    { id: '#ORD-1236', customer: 'Charlie Brown', date: 'Oct 15, 2023', amount: '$230.00', status: 'Shipped' },
    { id: '#ORD-1237', customer: 'Diana Prince', date: 'Oct 16, 2023', amount: '$89.99', status: 'Delivered' },
];

export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-accent">Good morning, Admin</h1>
                <p className="text-accent/50">Here&apos;s what&apos;s happening with your store today.</p>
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
                            <p className="text-sm text-accent/50 font-medium">{stat.name}</p>
                            <p className="text-2xl font-bold text-accent">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Navigation */}
            <div>
                <h2 className="text-xl font-bold text-accent mb-6">Quick Navigation</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {[
                        { name: 'Products', icon: ShoppingBag, href: '/dashboard/products', color: 'bg-primary/10 text-primary' },
                        { name: 'Categories', icon: Tag, href: '/dashboard/categories', color: 'bg-secondary/50 text-accent/70' },
                        { name: 'Orders', icon: ShoppingCart, href: '/dashboard/orders', color: 'bg-accent/5 text-accent/70' },
                        { name: 'Customers', icon: Users, href: '/dashboard/users', color: 'bg-secondary/30 text-accent/70' },
                        { name: 'Settings', icon: Settings, href: '/dashboard/settings', color: 'bg-secondary/20 text-accent/70' },
                    ].map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="bg-white p-6 rounded-3xl border border-secondary/30 shadow-sm hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-center group"
                        >
                            <div className={`w-12 h-12 rounded-2xl ${item.color} flex items-center justify-center mx-auto mb-4 transition-transform group-hover:rotate-12`}>
                                <item.icon className="w-6 h-6" />
                            </div>
                            <span className="font-bold text-accent group-hover:text-primary transition-colors">{item.name}</span>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Orders Table */}
                <div className="lg:col-span-2 bg-white rounded-3xl border border-secondary/30 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-secondary/10 flex items-center justify-between">
                        <h2 className="text-xl font-bold text-accent">Recent Orders</h2>
                        <button className="text-primary font-semibold text-sm hover:underline">View all</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-secondary/10 text-accent/50 text-xs uppercase tracking-wider">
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
                <div className="bg-white rounded-3xl border border-secondary/30 shadow-sm p-6">
                    <h2 className="text-xl font-bold text-accent mb-6">Store Activity</h2>
                    <div className="space-y-6">
                        {[
                            { time: '2 min ago', activity: 'New order received from Emma Watson', type: 'order' },
                            { time: '1 hour ago', activity: 'Product "Premium Watch" stock low', type: 'alert' },
                            { time: '3 hours ago', activity: 'New customer registration', type: 'user' },
                            { time: '5 hours ago', activity: 'Refund processed for #ORD-1230', type: 'refund' },
                        ].map((item, i) => (
                            <div key={i} className="flex gap-4">
                                <div className="relative">
                                    <div className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center">
                                        <Clock className="w-5 h-5 text-accent/40" />
                                    </div>
                                    {i !== 3 && <div className="absolute top-10 left-5 w-[2px] h-6 bg-secondary/20"></div>}
                                </div>
                                <div>
                                    <p className="text-sm text-accent font-medium leading-tight">{item.activity}</p>
                                    <p className="text-xs text-accent/40 mt-1">{item.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-8 py-3 bg-secondary/50 text-accent font-bold rounded-2xl hover:bg-secondary transition-all">
                        View Full Activity
                    </button>
                </div>
            </div>
        </div>
    );
}
