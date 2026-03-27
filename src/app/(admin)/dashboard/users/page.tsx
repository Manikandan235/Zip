import { Mail, Phone, Calendar, MoreVertical } from 'lucide-react';

const customers = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', phone: '+1 234 567 8901', joined: 'Oct 12, 2023', orders: 5, totalSpent: '₹4,500.00' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', phone: '+1 234 567 8902', joined: 'Oct 14, 2023', orders: 2, totalSpent: '₹890.00' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', phone: '+1 234 567 8903', joined: 'Oct 15, 2023', orders: 12, totalSpent: '₹12,305.50' },
    { id: 4, name: 'Diana Prince', email: 'diana@example.com', phone: '+1 234 567 8904', joined: 'Oct 16, 2023', orders: 1, totalSpent: '₹249.99' },
];

export default function AdminCustomersPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-accent">Customers</h1>
                <p className="text-accent/80">View and manage your customer relationships.</p>
            </div>

            <div className="bg-white rounded-3xl border border-secondary/30 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-secondary/10 text-accent/80 text-xs uppercase tracking-wider">
                                <th className="px-6 py-5 font-semibold">Customer</th>
                                <th className="px-6 py-5 font-semibold">Contact</th>
                                <th className="px-6 py-5 font-semibold">Joined At</th>
                                <th className="px-6 py-5 font-semibold text-center">Orders</th>
                                <th className="px-6 py-5 font-semibold">Total Spent</th>
                                <th className="px-6 py-5 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-secondary/10">
                            {customers.map((customer) => (
                                <tr key={customer.id} className="hover:bg-secondary/5 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                                                {customer.name.charAt(0)}
                                            </div>
                                            <span className="text-sm font-bold text-accent">{customer.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-0.5">
                                            <div className="flex items-center gap-2 text-xs text-accent/70">
                                                <Mail className="w-3 h-3 text-accent/70" />
                                                {customer.email}
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-accent/70">
                                                <Phone className="w-3 h-3 text-accent/70" />
                                                {customer.phone}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-accent/70">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4 text-accent/70" />
                                            {customer.joined}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="text-sm font-medium text-accent bg-secondary/30 px-3 py-1 rounded-full">
                                            {customer.orders}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold text-accent">{customer.totalSpent}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 text-accent/70 hover:text-accent hover:bg-secondary/50 rounded-lg transition-all">
                                            <MoreVertical className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
