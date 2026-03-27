import { getProducts } from "@/services/products";
import { getCategories } from "@/services/categories";
import ProductCard from "@/components/ui/ProductCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ShopFilters from "@/components/ui/ShopFilters";
import Link from "next/link";
import { ChevronRight, SlidersHorizontal } from "lucide-react";

export default async function ShopPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const params = await searchParams;
    const sort = typeof params.sort === 'string' ? params.sort : 'newest';
    const query = typeof params.q === 'string' ? params.q : '';

    const [productsRes, categoriesRes] = await Promise.all([
        getProducts({ sort, query }),
        getCategories()
    ]);

    const products = productsRes.data || [];
    const categories = categoriesRes.data || [];

    return (
        <main className="pt-32 pb-24 min-h-screen bg-[#fafafa]">
            <div className="container mx-auto px-4 md:px-6">
                {/* Header */}
                <div className="mb-12">
                    <ScrollReveal direction="down" distance={20}>

                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-accent font-display">
                            Nilgiri <span className="text-primary">Treasures</span>
                        </h1>
                    </ScrollReveal>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
                    {/* Sidebar / Filters */}
                    <aside className="w-full lg:w-80 space-y-8">
                        <ScrollReveal direction="right" distance={30}>
                            {/* Category Filter */}
                            <div className="p-6 md:p-10 bg-white rounded-3xl md:rounded-[2.5rem] border border-accent/5 shadow-xl shadow-accent/5">
                                <div className="flex items-center gap-3 mb-6 md:mb-10 pb-4 md:pb-6 border-b border-accent/5">
                                    <SlidersHorizontal className="w-4 h-4 md:w-5 h-5 text-primary" />
                                    <h3 className="font-bold text-accent uppercase tracking-[0.2em] text-[10px] md:text-xs">Filter by Category</h3>
                                </div>

                                    <div className="flex flex-col gap-2">
                                        <Link
                                            href="/shop"
                                            className="flex items-center justify-between py-4 px-6 rounded-2xl bg-accent text-background shadow-lg shadow-accent/20 font-bold text-sm transition-all duration-300"
                                        >
                                            All Items
                                            <ChevronRight className="w-4 h-4 ml-2" />
                                        </Link>
                                        {categories.map((cat) => (
                                            <Link
                                                key={cat.id}
                                                href={`/category/${cat.slug}`}
                                                className="group flex items-center justify-between py-4 px-6 rounded-2xl text-accent hover:bg-secondary/30 transition-all duration-300 font-bold text-sm"
                                            >
                                                {cat.name}
                                                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                            </Link>
                                        ))}
                                    </div>
                            </div>

                            {/* Add ShopFilters (Sort & Search) */}
                            <div className="mt-8">
                                <ShopFilters />
                            </div>
                        </ScrollReveal>
                    </aside>

                    {/* Products Grid */}
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-8 md:mb-12">
                            <div>
                                <h2 className="text-[10px] font-bold text-accent uppercase tracking-[0.4em] mb-1">Catalog</h2>
                                <p className="text-xs md:text-sm font-bold text-accent">
                                    Browsing <span className="text-primary font-bold">{products.length}</span> luxury jewels
                                </p>
                            </div>
                        </div>

                        {products.length > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-10">
                                {products.map((product, idx) => (
                                    <ScrollReveal key={product.id} direction="up" distance={20} delay={0.05 * idx}>
                                        <ProductCard product={product} />
                                    </ScrollReveal>
                                ))}
                            </div>
                        ) : (
                            <div className="py-24 text-center">
                                <h3 className="text-xl font-bold text-accent mb-2">No results found</h3>
                                <p className="text-accent/70">Try adjusting your search query or filters.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
