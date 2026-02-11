import { getCategoryBySlug, getCategories } from "@/services/categories";
import { getProductsByCategorySlug } from "@/services/products";
import ProductCard from "@/components/ui/ProductCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface CategoryPageProps {
    params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
    const { slug } = await params;

    // Fetch current category, all categories for sidebar, and products in parallel
    const [categoryRes, allCategoriesRes, productsRes] = await Promise.all([
        getCategoryBySlug(slug),
        getCategories(),
        getProductsByCategorySlug(slug)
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
                <div className="relative mb-12 rounded-[2.5rem] overflow-hidden bg-accent p-10 md:p-16 lg:p-20 text-background shadow-2xl shadow-accent/20">
                    <ScrollReveal direction="up" distance={30}>
                        <div className="relative z-10 max-w-2xl">
                            <nav className="flex items-center gap-2 mb-6 text-background/50 text-xs font-bold uppercase tracking-widest">
                                <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                                <ChevronRight className="w-3 h-3" />
                                <span className="text-primary italic">Category</span>
                            </nav>
                            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 italic font-display leading-[0.9]">
                                {category.name}
                            </h1>
                            <p className="text-lg md:text-xl text-background/70 font-medium leading-relaxed max-w-xl">
                                {category.description || `Explore our exclusive collection of handpicked ${category.name} sourced directly from the Nilgiri hills.`}
                            </p>
                        </div>
                    </ScrollReveal>

                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/20 to-transparent pointer-events-none" />
                    <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
                </div>

                {/* Filter and Content */}
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Sidebar / Filters */}
                    <aside className="w-full lg:w-72 space-y-8">
                        <ScrollReveal direction="right" distance={30}>
                            <div className="p-8 bg-background rounded-[2rem] border border-accent/5 shadow-xl shadow-accent/5">
                                <h3 className="font-bold text-accent mb-6 uppercase tracking-[0.2em] text-[10px]">Curated Collections</h3>
                                <div className="space-y-1">
                                    {allCategories.map((cat) => (
                                        <Link
                                            key={cat.id}
                                            href={`/category/${cat.slug}`}
                                            className={`group flex items-center justify-between py-3 px-4 rounded-xl transition-all duration-300 ${cat.slug === slug
                                                ? 'bg-primary text-background shadow-lg shadow-primary/20'
                                                : 'text-accent/60 hover:bg-secondary/30 hover:text-accent'
                                                }`}
                                        >
                                            <span className="text-sm font-bold italic">{cat.name}</span>
                                            <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${cat.slug === slug ? 'rotate-0' : 'group-hover:translate-x-1'}`} />
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Promotional Card */}
                            <div className="mt-8 relative overflow-hidden rounded-[2rem] aspect-[4/5] bg-primary group cursor-pointer">
                                <div className="absolute inset-0 bg-accent/20 mix-blend-overlay group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute inset-0 p-8 flex flex-col justify-end text-background z-10">
                                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] mb-2 opacity-70">Weekly Deal</span>
                                    <h4 className="text-2xl font-bold mb-4 italic leading-tight">Artisan Nilgiri Collection</h4>
                                    <button className="text-xs font-bold uppercase tracking-widest bg-background text-accent py-3 px-6 rounded-full self-start hover:bg-accent hover:text-background transition-colors">Shop Now</button>
                                </div>
                            </div>
                        </ScrollReveal>
                    </aside>

                    {/* Products Grid */}
                    <div className="flex-1">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
                            <div>
                                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-accent/30 mb-1">Results</h2>
                                <p className="text-sm font-medium text-accent">
                                    Showing <span className="text-primary font-bold">{products.length}</span> luxury items
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <select className="bg-background border border-accent/10 rounded-full px-6 py-2.5 text-xs font-bold text-accent outline-none appearance-none cursor-pointer focus:ring-2 ring-primary/20 transition-all">
                                    <option>Newest First</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                </select>
                            </div>
                        </div>

                        {products.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                                {products.map((product, idx) => (
                                    <ScrollReveal key={product.id} direction="up" distance={40} delay={0.05 * idx}>
                                        <ProductCard product={product} />
                                    </ScrollReveal>
                                ))}
                            </div>
                        ) : (
                            <ScrollReveal direction="up" distance={50}>
                                <div className="py-40 text-center rounded-[3rem] bg-background border border-accent/5 shadow-2xl shadow-accent/5">
                                    <div className="flex flex-col items-center">
                                        <div className="w-24 h-24 bg-secondary/30 rounded-full flex items-center justify-center mb-8 relative">
                                            <span className="text-5xl animate-bounce">🐚</span>
                                            <div className="absolute inset-0 rounded-full border border-primary/20 animate-ping" />
                                        </div>
                                        <h2 className="text-3xl font-bold text-accent mb-4 italic">Collection Arriving Soon</h2>
                                        <p className="text-accent/40 max-w-sm mx-auto font-medium leading-relaxed px-8">
                                            Our artisans are currently preparing the finest {category.name} collection for you. Be the first to know when it drops.
                                        </p>
                                        <button className="mt-8 px-8 py-4 bg-accent text-background rounded-full font-bold text-sm hover:bg-primary transition-all shadow-lg shadow-accent/20">Notify Me</button>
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
