import Image from "next/image";
import Link from "next/link";
import { Product } from "@/db/schema";

export default function ProductCard({ product }: { product: Product }) {
    return (
        <Link href={`/products/${product.id}`} className="group cursor-pointer block">
            <div className="relative aspect-square bg-secondary/30 rounded-3xl overflow-hidden mb-6 border border-secondary/20 shadow-sm transition-all hover:shadow-xl hover:border-primary/20">
                {product.image && (
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                )}
                <button className="absolute bottom-6 right-6 bg-background text-accent p-4 rounded-2xl shadow-xl opacity-100 translate-y-0 lg:opacity-0 lg:translate-y-4 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-300 hover:bg-primary hover:text-background">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                </button>
            </div>
            <div className="px-1 text-center">
                <h3 className="font-bold text-lg mb-1 text-accent group-hover:text-primary transition-colors">{product.name}</h3>
                <p className="font-bold text-primary">${product.price}</p>
            </div>
        </Link>
    );
}
