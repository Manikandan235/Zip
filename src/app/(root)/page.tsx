import Hero from "@/components/home/Hero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import HorizontalTicker from "@/components/home/HorizontalTicker";
import { getProducts } from "@/services/products";
import { Suspense } from "react";
import FeaturedProductsSkeleton from "@/components/home/FeaturedProductsSkeleton";
import CategoryGrid from "@/components/home/CategoryGrid";

export const revalidate = 3600; // revalidate at most every hour

export default async function Home() {
  // We fetch products for the ticker here, but Hero is static/fast.
  const { data: products = [] } = await getProducts();

  return (
    <main className="min-h-screen bg-background">
      <Hero />

      {/* HorizontalTicker depends on products, but it can be fast if cached */}
      <HorizontalTicker products={products.slice(0, 8)} />

      {/* Category Grid Section */}
      <Suspense fallback={<div className="h-96 bg-secondary/10 animate-pulse" />}>
        <CategoryGrid />
      </Suspense>

      {/* FeaturedProducts Section */}
      <Suspense fallback={<FeaturedProductsSkeleton />}>
        <FeaturedProducts />
      </Suspense>
    </main>
  );
}

