import Link from "next/link";
import { getFeaturedProducts } from "@/lib/services/products";
import ProductCard from "@/components/ui/ProductCard";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default async function FeaturedProducts() {
    const { data: products = [] } = await getFeaturedProducts();

    return (
        <section className="py-24 bg-background overflow-hidden">
            <div className="container mx-auto px-6">
                <ScrollReveal direction="up" distance={30}>
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2 text-accent">Featured Products</h2>
                            <p className="text-accent/60">Handpicked luxury essentials for you</p>
                        </div>
                        <Link href="/shop" className="text-sm font-bold text-primary hover:text-accent transition-colors">
                            View All Products &rarr;
                        </Link>
                    </div>
                </ScrollReveal>

                <ScrollReveal direction="up" distance={50} stagger={0.1} delay={0.2}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.length > 0 ? (
                            products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))
                        ) : (
                            <div className="col-span-full py-20 text-center border-2 border-dashed border-secondary/20 rounded-[2rem]">
                                <p className="text-accent/40 font-bold uppercase tracking-widest">No products found. Please seed the database.</p>
                            </div>
                        )}
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
