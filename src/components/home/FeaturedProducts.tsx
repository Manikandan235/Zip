import Link from "next/link";
import { getFeaturedProducts } from "@/services/products";
import ProductCard from "@/components/ui/ProductCard";

export default async function FeaturedProducts() {
    const products = await getFeaturedProducts();

    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2 text-accent">Featured Products</h2>
                        <p className="text-accent/60">Handpicked luxury essentials for you</p>
                    </div>
                    <Link href="/shop" className="text-sm font-bold text-primary hover:text-accent transition-colors">
                        View All Products &rarr;
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}
