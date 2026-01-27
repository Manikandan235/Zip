import Hero from "@/components/home/Hero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import HorizontalTicker from "@/components/home/HorizontalTicker";
import { getProducts } from "@/lib/services/products";
import { Suspense } from "react";
import FeaturedProductsSkeleton from "@/components/home/FeaturedProductsSkeleton";

export const revalidate = 3600; // revalidate at most every hour

export default async function Home() {
  // We fetch products for the ticker here, but Hero is static/fast.
  // Using Promise.all if we had more parallel fetches.
  const { data: products = [] } = await getProducts();

  return (
    <main className="min-h-screen bg-background">
      <Hero />

      {/* HorizontalTicker depends on products, but it can be fast if cached */}
      <HorizontalTicker products={products.slice(0, 8)} />

      {/* FeaturedProducts fetches its own data, let's wrap it in Suspense to show Hero instantly */}
      <Suspense fallback={<FeaturedProductsSkeleton />}>
        <FeaturedProducts />
      </Suspense>
    </main>
  );
}
