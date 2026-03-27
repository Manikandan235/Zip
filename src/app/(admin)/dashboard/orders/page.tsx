import { ShoppingCart } from 'lucide-react';

export default function AdminOrdersPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-accent">Orders</h1>
                <p className="text-accent/80">Track and manage customer purchases.</p>
            </div>

            <div className="bg-white p-12 rounded-3xl border border-secondary/30 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 bg-secondary/30 rounded-full flex items-center justify-center text-accent/20">
                    <ShoppingCart className="w-8 h-8" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-accent">No orders found</h3>
                    <p className="text-accent/80 max-w-sm">When customers start buying your products, their orders will appear here.</p>
                </div>
            </div>
        </div>
    );
}
