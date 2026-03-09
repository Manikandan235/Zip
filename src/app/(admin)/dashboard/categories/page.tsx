'use client';

import { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, Tag as TagIcon } from 'lucide-react';
import Link from 'next/link';
import { Category } from '@/db/schema';
import { getCategories } from '@/services/categories';

export default function AdminCategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            const { data, error } = await getCategories();
            if (data) {
                setCategories(data);
            } else if (error) {
                console.error(error);
            }
            setIsLoading(false);
        };

        fetchCategories();
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-accent">Categories</h1>
                    <p className="text-accent/50">Organize your products into logical groups.</p>
                </div>
                <Link
                    href="/dashboard/categories/new"
                    className="flex items-center gap-2 bg-primary text-background px-6 py-3 rounded-2xl font-bold hover:bg-accent transition-all shadow-lg shadow-primary/20 self-start"
                >
                    <Plus className="w-5 h-5" />
                    <span>Add Category</span>
                </Link>
            </div>

            {/* Filter/Search Bar */}
            <div className="bg-white p-4 rounded-2xl border border-secondary/30 flex items-center gap-4">
                <div className="flex-1 flex items-center gap-3 bg-secondary/10 px-4 py-2 rounded-xl border border-secondary/20">
                    <Search className="w-4 h-4 text-accent/40" />
                    <input
                        type="text"
                        placeholder="Search categories..."
                        className="bg-transparent border-none outline-none text-sm w-full text-accent"
                    />
                </div>
            </div>

            {/* Categories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {isLoading ? (
                    [1, 2, 3].map(i => (
                        <div key={i} className="bg-white p-6 rounded-3xl border border-secondary/30 animate-pulse h-40"></div>
                    ))
                ) : categories.length > 0 ? (
                    categories.map((cat) => (
                        <div key={cat.id} className="bg-white p-6 rounded-3xl border border-secondary/30 shadow-sm hover:shadow-md transition-shadow group">
                            <div className="flex items-start justify-between mb-4">
                                <div className="p-3 bg-secondary/30 rounded-2xl text-accent">
                                    <TagIcon className="w-6 h-6" />
                                </div>
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Link
                                        href={`/dashboard/categories/${cat.id}/edit`}
                                        className="p-2 text-accent/40 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                    </Link>
                                    <button
                                        onClick={async () => {
                                            if (confirm('Are you sure you want to delete this category?')) {
                                                const { deleteCategoryAction } = (require('./actions') as typeof import('./actions'));
                                                await deleteCategoryAction(cat.id);
                                                window.location.reload();
                                            }
                                        }}
                                        className="p-2 text-accent/40 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                            <div>
                                <h3 className="font-bold text-accent text-lg">{cat.name}</h3>
                                <p className="text-sm text-accent/50 line-clamp-2 mt-1">{cat.description || 'No description provided.'}</p>
                                <div className="mt-4 flex items-center justify-between">
                                    <span className="text-xs font-bold text-primary px-2 py-1 bg-primary/10 rounded-md uppercase tracking-wider">{cat.slug}</span>
                                    <span className="text-xs text-accent/30 font-medium italic">Active</span>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full py-20 text-center border-2 border-dashed border-secondary/20 rounded-[2rem]">
                        <p className="text-accent/40 font-bold uppercase tracking-widest">No categories found.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
