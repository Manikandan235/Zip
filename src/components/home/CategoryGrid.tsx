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
                            <h2 className="text-4xl font-bold tracking-tight text-accent leading-none">Shop by Category</h2>
                        </div>
                        <Link href="/shop" className="text-xs font-bold uppercase tracking-widest text-primary hover:text-primary transition-colors border-b border-primary/20 pb-1 mb-1 hidden sm:block">View All</Link>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5 gap-4 sm:gap-6 md:gap-8 lg:gap-10">
                    {categories.map((category, idx) => {
                        const Icon = iconMap[category.slug] || Leaf;
                        return (
                            <ScrollReveal key={category.id} direction="up" distance={20} delay={0.05 * idx} className="h-full">
                                <Link
                                    href={`/category/${category.slug}`}
                                    className="group/card flex flex-col items-center gap-2 lg:gap-5 lg:p-8 lg:bg-white lg:border lg:border-accent/5 lg:rounded-[2.5rem] lg:shadow-sm lg:hover:shadow-xl lg:hover:shadow-primary/5 transition-all duration-500 hover:-translate-y-1.5 w-full h-full relative"
                                >
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-20 lg:h-20 bg-secondary/30 rounded-full lg:rounded-2xl flex items-center justify-center group-hover/card:bg-primary group-hover/card:scale-110 transition-all duration-500 shadow-sm lg:shadow-none">
                                        <Icon className="w-6 h-6 sm:w-6 sm:h-6 lg:w-10 lg:h-10 text-primary group-hover/card:text-background transition-colors" />
                                    </div>
                                    <div className="text-center">
                                        <h3 className="text-[10px] sm:text-xs lg:text-sm font-bold text-accent tracking-tight leading-tight group-hover/card:text-primary transition-colors uppercase lg:max-w-[150px] mx-auto">
                                            {category.name}
                                        </h3>
                                        <span className="hidden lg:block text-[9px] text-primary font-bold uppercase tracking-widest mt-2 opacity-0 group-hover/card:opacity-100 transition-all transform translate-y-2 group-hover/card:translate-y-0">
                                            Explore
                                        </span>
                                    </div>
                                    
                                    {/* Subtle Glow - only on desktop */}
                                    <div className="hidden lg:block absolute inset-0 bg-primary/[0.01] opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 rounded-[2.5rem]" />
                                </Link>
                            </ScrollReveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
