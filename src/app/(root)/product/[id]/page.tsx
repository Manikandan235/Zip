import { getProductById, getFeaturedProducts } from "@/services/products";
import { getCategoryById } from "@/services/categories";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Star, Heart, Share2, ShieldCheck, Truck, RotateCcw, Minus, Plus } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ProductCard from "@/components/ui/ProductCard";

interface ProductPageProps {
    params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
    const { id } = await params;
    const productRes = await getProductById(id);
    const product = productRes.data;

    if (!product) {
        notFound();
    }

    const categoryRes = product.categoryId ? await getCategoryById(product.categoryId) : { data: null };
    const category = categoryRes.data;

    const relatedProductsRes = await getFeaturedProducts(4);
    const relatedProducts = relatedProductsRes.data || [];

    return (
        <main className="pt-32 pb-24 bg-[#fafafa]">
            <div className="container mx-auto px-4 md:px-6">
                {/* Breadcrumbs */}
                <nav className="flex items-center gap-2 mb-12 text-accent/40 text-xs font-bold uppercase tracking-widest px-4">
                    <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                    <ChevronRight className="w-3 h-3" />
                    <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
                    {category && (
                        <>
                            <ChevronRight className="w-3 h-3" />
                            <Link href={`/category/${category.slug}`} className="hover:text-primary transition-colors">{category.name}</Link>
                        </>
                    )}
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-primary italic">{product.name}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Left: Product Image */}
                    <ScrollReveal direction="left" distance={40}>
                        <div className="relative group">
                            <div className="aspect-square relative rounded-[3rem] overflow-hidden bg-white border border-accent/5 shadow-2xl shadow-accent/10">
                                {product.image && (
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                                        priority
                                    />
                                )}
                                {/* Decorative elements */}
                                <div className="absolute top-8 left-8">
                                    <span className="bg-primary/90 backdrop-blur-md text-background text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full shadow-lg">
                                        Authentic
                                    </span>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* Right: Product Details */}
                    <ScrollReveal direction="right" distance={40}>
                        <div className="space-y-10">
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="flex text-primary">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 fill-current" />
                                        ))}
                                    </div>
                                    <span className="text-xs font-bold text-accent/30 uppercase tracking-widest">(4.9 • 24 Reviews)</span>
                                </div>
                                <h1 className="text-4xl md:text-6xl font-bold text-accent tracking-tighter italic leading-tight">
                                    {product.name}
                                </h1>
                                <div className="flex items-baseline gap-4">
                                    <span className="text-3xl font-bold text-primary italic">₹{product.price}</span>
                                    {/* Mock original price */}
                                    <span className="text-xl text-accent/20 line-through font-medium italic">₹{(Number(product.price) * 1.2).toFixed(2)}</span>
                                </div>
                            </div>

                            <p className="text-lg text-accent/60 leading-relaxed font-medium">
                                {product.description}
                            </p>

                            <div className="pt-6 border-t border-accent/5 space-y-8">
                                {/* Quantity and Add to Cart */}
                                <div className="flex flex-wrap items-center gap-6">
                                    <div className="flex items-center bg-secondary/30 rounded-2xl border border-accent/5 p-1">
                                        <button className="p-3 hover:text-primary transition-colors">
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <span className="px-6 font-bold text-accent">1</span>
                                        <button className="p-3 hover:text-primary transition-colors">
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <button className="flex-1 min-w-[200px] bg-accent text-background py-5 rounded-2xl font-bold text-sm uppercase tracking-[0.2em] hover:bg-primary transition-all shadow-xl shadow-accent/20 active:scale-[0.98]">
                                        Add to Cart
                                    </button>
                                    <button className="p-5 bg-background border border-accent/10 text-accent rounded-2xl hover:text-rose-500 hover:bg-rose-50 transition-all shadow-sm">
                                        <Heart className="w-5 h-5" />
                                    </button>
                                </div>

                                {/* Features List */}
                                <div className="grid grid-cols-2 gap-6 pt-6">
                                    <div className="flex items-center gap-4 text-accent/60">
                                        <div className="p-3 bg-emerald-50 text-emerald-500 rounded-xl">
                                            <ShieldCheck className="w-5 h-5" />
                                        </div>
                                        <span className="text-xs font-bold uppercase tracking-wider">Purity Guaranteed</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-accent/60">
                                        <div className="p-3 bg-blue-50 text-blue-500 rounded-xl">
                                            <Truck className="w-5 h-5" />
                                        </div>
                                        <span className="text-xs font-bold uppercase tracking-wider">Fast Shipping</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-accent/60">
                                        <div className="p-3 bg-amber-50 text-amber-500 rounded-xl">
                                            <RotateCcw className="w-5 h-5" />
                                        </div>
                                        <span className="text-xs font-bold uppercase tracking-wider">Nilgiri Origin</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-accent/60">
                                        <div className="p-3 bg-primary/10 text-primary rounded-xl">
                                            <Share2 className="w-5 h-5" />
                                        </div>
                                        <span className="text-xs font-bold uppercase tracking-wider">Eco-Friendly</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>

                {/* Related Products */}
                <div className="mt-32">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.4em] mb-2 block">Premium Curation</span>
                            <h2 className="text-4xl font-bold text-accent tracking-tighter italic">Related Treasures</h2>
                        </div>
                        <Link href="/shop" className="text-xs font-bold uppercase tracking-widest text-accent hover:text-primary transition-colors border-b-2 border-primary/20 pb-1">View Collection</Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {relatedProducts.map((relProduct, idx) => (
                            <ScrollReveal key={relProduct.id} direction="up" distance={30} delay={0.1 * idx}>
                                <ProductCard product={relProduct} />
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
