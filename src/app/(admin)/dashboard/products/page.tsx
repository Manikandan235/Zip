import { getProducts } from '@/services/products';
import { getCategories } from '@/services/categories';
import { Plus, Search, Edit2, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import DeleteProductButton from '@/components/admin/DeleteProductButton';

export default async function AdminProductsPage() {
    const [productsRes, categoriesRes] = await Promise.all([
        getProducts(),
        getCategories()
    ]);

    const allProducts = productsRes.data || [];
    const allCategories = categoriesRes.data || [];
    const categoryMap = new Map(allCategories.map(c => [c.id, c.name]));

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-accent">Products</h1>
                    <p className="text-accent/50">Manage your store&apos;s items, pricing, and stock.</p>
                </div>
                <Link
                    href="/dashboard/products/new"
                    className="flex items-center gap-2 bg-primary text-background px-6 py-3 rounded-2xl font-bold hover:bg-accent transition-all shadow-lg shadow-primary/20 self-start"
                >
                    <Plus className="w-5 h-5" />
                    <span>Add Product</span>
                </Link>
            </div>

            {/* Filter/Search Bar */}
            <div className="bg-white p-4 rounded-2xl border border-secondary/30 flex items-center gap-4">
                <div className="flex-1 flex items-center gap-3 bg-secondary/10 px-4 py-2 rounded-xl border border-secondary/20">
                    <Search className="w-4 h-4 text-accent/40" />
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="bg-transparent border-none outline-none text-sm w-full text-accent"
                    />
                </div>
                <select className="bg-secondary/10 border border-secondary/20 px-4 py-2 rounded-xl text-sm font-medium text-accent outline-none">
                    <option>All Categories</option>
                    {allCategories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                </select>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-3xl border border-secondary/30 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-secondary/10 text-accent/50 text-xs uppercase tracking-wider">
                                <th className="px-6 py-5 font-semibold">Product</th>
                                <th className="px-6 py-5 font-semibold">Category</th>
                                <th className="px-6 py-5 font-semibold">Price</th>
                                <th className="px-6 py-5 font-semibold">Stock</th>
                                <th className="px-6 py-5 font-semibold">Status</th>
                                <th className="px-6 py-5 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-secondary/10">
                            {allProducts.map((product) => (
                                <tr key={product.id} className="hover:bg-secondary/5 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 relative rounded-lg overflow-hidden bg-secondary/30 flex-shrink-0">
                                                {product.image ? (
                                                    <Image src={product.image} alt={product.name} fill className="object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-accent/20">
                                                        <Box className="w-6 h-6" />
                                                    </div>
                                                )}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-accent group-hover:text-primary transition-colors">{product.name}</p>
                                                <p className="text-xs text-accent/40 truncate max-w-[200px]">{product.description}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-accent/70">
                                        <span className="px-3 py-1 bg-secondary/30 rounded-full text-xs font-medium">
                                            {product.categoryId ? categoryMap.get(product.categoryId) : 'Uncategorized'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold text-accent">₹{product.price}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-sm font-medium text-accent/70">{product.stock} in stock</span>
                                            <div className="w-24 h-1 bg-secondary/20 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full ${Number(product.stock) < 10 ? 'bg-rose-400' : 'bg-emerald-400'}`}
                                                    style={{ width: `${Math.min(Number(product.stock) * 2, 100)}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${product.featured ? 'bg-amber-100 text-amber-700' : 'bg-secondary/30 text-accent/60'
                                            }`}>
                                            {product.featured ? 'Featured' : 'Standard'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Link href={`/product/${product.id}`} className="p-2 text-accent/40 hover:text-primary hover:bg-primary/5 rounded-lg transition-all" title="View details">
                                                <ExternalLink className="w-4 h-4" />
                                            </Link>
                                            <Link href={`/dashboard/products/${product.id}/edit`} className="p-2 text-accent/40 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all" title="Edit">
                                                <Edit2 className="w-4 h-4" />
                                            </Link>
                                            <DeleteProductButton id={product.id} />
                                        </div>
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

function Box({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
            <path d="m3.3 7 8.7 5 8.7-5" />
            <path d="M12 22V12" />
        </svg>
    )
}

