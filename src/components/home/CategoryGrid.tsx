import Link from "next/link";
import { getCategories } from "@/services/categories";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { ChevronRight, Droplets, Leaf, Cookie, Sparkles, Coffee } from "lucide-react";

const iconMap: Record<string, any> = {
    "aromatherapy-oil": Droplets,
    "essentail-oil": Leaf,
    "homemade-chocolate": Cookie,
    "nilgiri-spice": Sparkles,
    "nilgiri-tea-coffee": Coffee,
};

export default async function CategoryGrid() {
    const { data: categories = [] } = await getCategories();

    return (
        <section className="py-20 bg-[#FDFBF7] overflow-hidden">
            <div className="container mx-auto px-6">
                <ScrollReveal direction="up" distance={20}>
                    <div className="flex items-end justify-between mb-12">
                        <div>
                            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.5em] mb-4 block">Nilgiri Essentials</span>
                            <h2 className="text-4xl font-bold tracking-tight text-accent italic leading-none">Shop by Category</h2>
                        </div>
                        <Link href="/shop" className="text-xs font-bold uppercase tracking-widest text-primary/60 hover:text-primary transition-colors border-b border-primary/20 pb-1 mb-1 hidden sm:block">View All</Link>
                    </div>
                </ScrollReveal>

                <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-3 sm:gap-4 md:gap-6">
                    {categories.map((category, idx) => {
                        const Icon = iconMap[category.slug] || Leaf;
                        return (
                            <ScrollReveal key={category.id} direction="up" distance={20} delay={0.05 * idx} className="flex-1 md:flex-none w-[45%] sm:w-auto">
                                <Link
                                    href={`/category/${category.slug}`}
                                    className="group/card flex flex-col md:flex-row items-center gap-3 md:gap-4 px-4 md:px-6 py-4 md:py-5 rounded-2xl md:rounded-[2rem] bg-white border border-accent/5 shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-1 w-full"
                                >
                                    <div className="w-10 h-10 md:w-12 md:h-12 bg-secondary/20 rounded-xl md:rounded-2xl flex items-center justify-center group-hover/card:bg-primary group-hover/card:scale-110 transition-all duration-500">
                                        <Icon className="w-5 h-5 md:w-6 md:h-6 text-primary group-hover/card:text-background transition-colors" />
                                    </div>
                                    <div className="text-center md:text-left">
                                        <h3 className="text-[11px] md:text-sm font-bold text-accent italic tracking-tight leading-tight group-hover/card:text-primary transition-colors uppercase md:capitalize">{category.name}</h3>
                                        <span className="hidden md:block text-[9px] text-accent/30 font-bold uppercase tracking-widest mt-0.5">Explore</span>
                                    </div>
                                    
                                    {/* Sublte Glow */}
                                    <div className="absolute inset-0 bg-primary/[0.02] opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 rounded-2xl md:rounded-[2rem]" />
                                </Link>
                            </ScrollReveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
