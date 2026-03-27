import Link from "next/link";
import { getFeaturedProducts } from "@/services/products";
import ProductMarquee from "./ProductMarquee";

export default async function FeaturedProducts() {
    // Increase limit to 10 for the marquee
    const { data: products = [] } = await getFeaturedProducts(10);

    return (
        <section className="py-24 bg-background overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2 text-accent">Featured Products</h2>
                        <p className="text-accent/60">Handpicked Nilgiri treasures for you</p>
                    </div>
                    <Link href="/shop" className="text-sm font-bold text-primary hover:text-accent transition-colors">
                        View All Products &rarr;
                    </Link>
                </div>

                {products.length > 0 ? (
                    <ProductMarquee products={products} />
                ) : (
                    <div className="py-20 text-center border-2 border-dashed border-secondary/20 rounded-[2rem]">
                        <p className="text-accent/40 font-bold uppercase tracking-widest">No products found. Please seed the database.</p>
                    </div>
                )}
            </div>
        </section>
    );
}
