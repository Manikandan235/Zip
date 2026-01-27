import Hero from "@/components/home/Hero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import HorizontalTicker from "@/components/home/HorizontalTicker";
import { getProducts } from "@/services/products";

export default async function Home() {
  const products = await getProducts();

  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <HorizontalTicker products={products.slice(0, 8)} />
      <FeaturedProducts />
    </main>
  );
}
