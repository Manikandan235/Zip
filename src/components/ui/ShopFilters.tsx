'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useCallback, useState, useEffect } from 'react';

export default function ShopFilters() {
    const router = useRouter();
    const searchParams = useSearchParams();
    
    const [search, setSearch] = useState(searchParams.get('q') || '');
    const currentSort = searchParams.get('sort') || 'newest';

    const createQueryString = useCallback(
        (name: string, value: string) => {
            const params = new URLSearchParams(searchParams.toString());
            if (value) {
                params.set(name, value);
            } else {
                params.delete(name);
            }
            return params.toString();
        },
        [searchParams]
    );

    const handleSortChange = (value: string) => {
        router.push(`?${createQueryString('sort', value)}`, { scroll: false });
    };

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.push(`?${createQueryString('q', search)}`, { scroll: false });
    };

    const clearSearch = () => {
        setSearch('');
        router.push(`?${createQueryString('q', '')}`, { scroll: false });
    };

    return (
        <div className="space-y-6">
            {/* Search Input */}
            <div className="p-6 bg-white rounded-3xl border border-accent/5 shadow-xl shadow-accent/5">
                <form onSubmit={handleSearchSubmit} className="relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent/40 group-focus-within:text-primary transition-colors" />
                    <input
                        type="text"
                        placeholder="Search Nilgiri jewels..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-11 pr-10 py-3.5 bg-secondary/10 border border-secondary/20 rounded-2xl focus:outline-none focus:border-primary/40 transition-all text-xs font-bold text-accent placeholder:text-accent/40"
                    />
                    {search && (
                        <button 
                            type="button"
                            onClick={clearSearch}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-secondary/30 rounded-full transition-colors"
                        >
                            <X className="w-3 h-3 text-accent/60" />
                        </button>
                    )}
                </form>
            </div>

            {/* Sorting */}
            <div className="p-6 bg-white rounded-3xl border border-accent/5 shadow-xl shadow-accent/5">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-accent/5">
                    <SlidersHorizontal className="w-4 h-4 text-primary" />
                    <h3 className="font-bold text-accent uppercase tracking-[0.2em] text-[10px]">Sort Collection</h3>
                </div>
                <div className="flex flex-col gap-2">
                    {[
                        { label: 'Newest Arrivals', value: 'newest' },
                        { label: 'Price: Low to High', value: 'price-asc' },
                        { label: 'Price: High to Low', value: 'price-desc' },
                    ].map((option) => (
                        <button
                            key={option.value}
                            onClick={() => handleSortChange(option.value)}
                            className={`flex items-center justify-between py-3.5 px-6 rounded-2xl font-bold text-xs transition-all duration-300 border ${
                                currentSort === option.value
                                    ? 'bg-accent text-background border-accent shadow-lg shadow-accent/10'
                                    : 'text-accent/80 hover:bg-secondary/30 border-transparent'
                            }`}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
