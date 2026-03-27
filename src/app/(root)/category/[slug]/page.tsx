import { getCategoryBySlug, getCategories } from "@/services/categories";
import { getProductsByCategorySlug } from "@/services/products";
import ProductCard from "@/components/ui/ProductCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import ShopFilters from "@/components/ui/ShopFilters";

interface CategoryPageProps {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
    const { slug } = await params;
    const sParams = await searchParams;
    const sort = typeof sParams.sort === 'string' ? sParams.sort : 'newest';
    const query = typeof sParams.q === 'string' ? sParams.q : '';

    // Fetch current category, all categories for sidebar, and products in parallel
    const [categoryRes, allCategoriesRes, productsRes] = await Promise.all([
        getCategoryBySlug(slug),
        getCategories(),
        getProductsByCategorySlug(slug, { sort, query })
    ]);

    const category = categoryRes.data;
    const allCategories = allCategoriesRes.data || [];
    const products = productsRes.data || [];

    if (!category) {
        notFound();
    }

    return (
        <main className="pt-32 pb-24 min-h-screen bg-[#fafafa]">
            <div className="container mx-auto px-4 md:px-6">
                {/* Hero section for category */}
                <div className="mb-12">
                    <ScrollReveal direction="down" distance={20}>

                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-accent font-display">
                            {category.name}
                        </h1>
                        {category.description && (
                            <p className="mt-4 text-accent max-w-2xl font-bold leading-relaxed">
                                {category.description}
                            </p>
                        )}
                    </ScrollReveal>
                </div>

                {/* Filter and Content */}
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Sidebar / Filters */}
                    <aside className="w-full lg:w-72 space-y-8">
                        <ScrollReveal direction="right" distance={30}>
                            <div className="p-8 bg-white rounded-[2rem] border border-accent/5 shadow-xl shadow-accent/5">
                                <h3 className="font-bold text-accent mb-6 uppercase tracking-[0.2em] text-[10px]">Curated Collections</h3>
                                <div className="flex flex-col gap-2">
                                    <Link
                                        href="/shop"
                                        className="group flex items-center justify-between py-4 px-6 rounded-2xl text-accent hover:bg-secondary/30 transition-all duration-300 font-bold text-sm"
                                    >
                                        All Items
                                        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                    {allCategories.map((cat) => (
                                        <Link
                                            key={cat.id}
                                            href={`/category/${cat.slug}`}
                                            className={`group flex items-center justify-between py-4 px-6 rounded-2xl transition-all duration-300 font-bold text-sm ${cat.slug === slug
                                                ? 'bg-accent text-background shadow-lg shadow-accent/20'
                                                : 'text-accent hover:bg-secondary/30'
                                                }`}
                                        >
                                            {cat.name}
                                            <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${cat.slug === slug ? 'rotate-0' : 'group-hover:translate-x-1'}`} />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                            
                            {/* Shop Filters Integration */}
                            <div className="mt-8">
                                <ShopFilters />
                            </div>
                        </ScrollReveal>
                    </aside>

                    {/* Products Grid */}
                    <div className="flex-1">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
                            <div>
                                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-1">Results</h2>
                                <p className="text-sm font-bold text-accent">
                                    Showing <span className="text-primary font-bold">{products.length}</span> luxury items
                                </p>
                            </div>
                        </div>

                        {products.length > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-10">
                                {products.map((product, idx) => (
                                    <ScrollReveal key={product.id} direction="up" distance={40} delay={0.05 * idx}>
                                        <ProductCard product={product} />
                                    </ScrollReveal>
                                ))}
                            </div>
                        ) : (
                            <ScrollReveal direction="up" distance={50}>
                                <div className="py-40 text-center rounded-[3rem] bg-white border border-accent/5 shadow-2xl shadow-accent/5">
                                    <div className="flex flex-col items-center">
                                        <div className="w-24 h-24 bg-secondary/30 rounded-full flex items-center justify-center mb-8 relative border border-primary/20">
                                            <span className="text-5xl">⚓</span>
                                        </div>
                                        <h2 className="text-3xl font-bold text-accent mb-4">No matching items</h2>
                                        <p className="text-accent max-w-sm mx-auto font-bold leading-relaxed px-8">
                                            We couldn't find any {category.name} that match your current filters. Try resetting your search.
                                        </p>
                                        <Link href={`/category/${slug}`} className="mt-8 px-8 py-4 bg-accent text-background rounded-full font-bold text-sm hover:bg-primary transition-all shadow-lg shadow-accent/20">Clear All Filters</Link>
                                    </div>
                                </div>
                            </ScrollReveal>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
