import { getProductByIdAction } from "@/actions/products";
import Image from "next/image";
import { notFound } from "next/navigation";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = await getProductByIdAction(id);

    if (!product) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-background pt-32 pb-24">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div className="relative aspect-square bg-secondary/20 rounded-[3rem] overflow-hidden border border-secondary/30">
                        {product.image && (
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover"
                                priority
                            />
                        )}
                    </div>

                    <div className="flex flex-col justify-center space-y-10">
                        <div className="space-y-4">
                            <h1 className="text-5xl font-bold tracking-tight text-accent leading-tight">{product.name}</h1>
                            <p className="text-3xl font-bold text-primary">${product.price}</p>
                        </div>

                        <p className="text-lg text-accent/70 leading-relaxed max-w-xl">
                            {product.description}
                        </p>

                        <div className="flex flex-wrap gap-4 pt-4">
                            <button className="flex-1 md:flex-none px-12 py-5 bg-accent text-background rounded-2xl font-bold hover:bg-primary transition-all shadow-xl shadow-accent/10 active:scale-95 text-lg">
                                Add to Cart
                            </button>
                            <button className="p-5 border border-secondary rounded-2xl text-accent hover:bg-secondary transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-8 pt-10 border-t border-secondary/50 uppercase tracking-widest text-[10px] font-bold text-accent/40">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-secondary/50 flex items-center justify-center text-accent">✓</div>
                                Free Worldwide Shipping
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-secondary/50 flex items-center justify-center text-accent">✓</div>
                                12 Months Warranty
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
