import { getProducts } from "@/services/products";
import { getCategories } from "@/services/categories";
import ProductCard from "@/components/ui/ProductCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Link from "next/link";
import { ChevronRight, SlidersHorizontal } from "lucide-react";

export default async function ShopPage() {
    const [productsRes, categoriesRes] = await Promise.all([
        getProducts(),
        getCategories()
    ]);

    const products = productsRes.data || [];
    const categories = categoriesRes.data || [];

    return (
        <main className="pt-32 pb-24 min-h-screen bg-[#fafafa]">
            <div className="container mx-auto px-4 md:px-6">
                {/* Header */}
                <div className="relative mb-16 rounded-[3rem] overflow-hidden bg-accent p-12 md:p-20 text-background shadow-2xl shadow-accent/20">
                    <ScrollReveal direction="up" distance={30}>
                        <div className="max-w-2xl">
                            <nav className="flex items-center gap-2 mb-8 text-background/50 text-xs font-bold uppercase tracking-widest">
                                <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                                <ChevronRight className="w-3 h-3" />
                                <span className="text-primary italic">The Shop</span>
                            </nav>
                            <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 italic font-display leading-[0.8] animate-in slide-in-from-left duration-700">
                                Mountain <br />
                                <span className="text-primary italic">Treasures</span>
                            </h1>
                            <p className="text-xl text-background/70 font-medium leading-relaxed max-w-lg">
                                Discover the full collection of authentic Nilgiri specialties, from medicinal oils to artisan chocolates.
                            </p>
                        </div>
                    </ScrollReveal>

                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/10 to-transparent" />
                </div>

                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Sidebar / Filters */}
                    <aside className="w-full lg:w-80 space-y-12">
                        <ScrollReveal direction="right" distance={30}>
                            <div className="p-10 bg-white rounded-[2.5rem] border border-accent/5 shadow-xl shadow-accent/5">
                                <div className="flex items-center gap-3 mb-10 pb-6 border-b border-accent/5">
                                    <SlidersHorizontal className="w-5 h-5 text-primary" />
                                    <h3 className="font-bold text-accent uppercase tracking-[0.2em] text-xs">Filter by Category</h3>
                                </div>

                                <div className="space-y-2">
                                    <Link
                                        href="/shop"
                                        className="flex items-center justify-between py-4 px-6 rounded-2xl bg-primary text-background shadow-lg shadow-primary/20 font-bold italic text-sm"
                                    >
                                        All Products
                                        <ChevronRight className="w-4 h-4" />
                                    </Link>
                                    {categories.map((cat) => (
                                        <Link
                                            key={cat.id}
                                            href={`/category/${cat.slug}`}
                                            className="group flex items-center justify-between py-4 px-6 rounded-2xl text-accent/60 hover:bg-secondary/30 hover:text-accent transition-all duration-300 font-bold italic text-sm"
                                        >
                                            {cat.name}
                                            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Promotional card */}
                            <div className="mt-12 bg-accent rounded-[2.5rem] p-10 text-background overflow-hidden relative group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full -mr-16 -mt-16 blur-3xl group-hover:scale-150 transition-transform duration-1000" />
                                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-3 block">Est. 1967</span>
                                <h4 className="text-3xl font-bold italic tracking-tighter mb-6 relative z-10">Purity from <br /> the Hills</h4>
                                <button className="px-6 py-3 bg-white text-accent rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-primary hover:text-background transition-colors">Our Story</button>
                            </div>
                        </ScrollReveal>
                    </aside>

                    {/* Products Grid */}
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-12">
                            <div>
                                <h2 className="text-[10px] font-bold text-accent/30 uppercase tracking-[0.4em] mb-1">Catalog</h2>
                                <p className="text-sm font-medium text-accent">
                                    Browsing <span className="text-primary font-bold">{products.length}</span> curated items
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10">
                            {products.map((product, idx) => (
                                <ScrollReveal key={product.id} direction="up" distance={40} delay={0.05 * idx}>
                                    <ProductCard product={product} />
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
