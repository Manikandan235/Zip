import { getAllProductsAction } from "@/actions/products";
import ProductCard from "@/components/ui/ProductCard";

export default async function ShopPage() {
    const products = await getAllProductsAction();

    return (
        <div className="min-h-screen bg-background pt-32 pb-24">
            <div className="container mx-auto px-6 text-center mb-20">
                <h1 className="text-6xl font-bold text-accent mb-4 tracking-tight">Luxury Shop</h1>
                <p className="text-primary font-medium tracking-[0.2em] uppercase text-xs">Exclusively Curated Collection</p>
            </div>

            <div className="container mx-auto px-6">
                {products.length === 0 ? (
                    <div className="text-center py-20 bg-secondary/10 rounded-3xl border border-dashed border-secondary">
                        <p className="text-accent/50 italic">The boutique is currently refreshing its collection...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
