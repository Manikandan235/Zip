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
        <section className="py-24 bg-[#FDFBF7]">
            <div className="container mx-auto px-6">
                <ScrollReveal direction="up" distance={30}>
                    <div className="text-center mb-16">
                        <span className="text-[10px] font-bold text-primary uppercase tracking-[0.5em] mb-4 block">Nilgiri Essentials</span>
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-accent italic">Shop by Category</h2>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((category, idx) => {
                        const Icon = iconMap[category.slug] || Leaf;
                        return (
                            <ScrollReveal key={category.id} direction="up" distance={40} delay={0.1 * idx}>
                                <Link
                                    href={`/category/${category.slug}`}
                                    className="group relative h-80 rounded-[3rem] overflow-hidden bg-white border border-accent/5 shadow-xl shadow-accent/5 flex flex-col items-center justify-center p-8 transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10"
                                >
                                    {/* Decorative background */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                                    <div className="relative z-10 flex flex-col items-center text-center">
                                        <div className="w-20 h-20 bg-secondary/30 rounded-[2rem] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary transition-all duration-500">
                                            <Icon className="w-10 h-10 text-primary group-hover:text-background transition-colors" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-accent mb-3 italic tracking-tight">{category.name}</h3>
                                        <p className="text-accent/50 text-sm font-medium px-4 line-clamp-2">{category.description}</p>
                                    </div>

                                    <div className="absolute bottom-8 right-8 w-12 h-12 bg-accent text-background rounded-full flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow-lg shadow-accent/20">
                                        <ChevronRight className="w-6 h-6" />
                                    </div>
                                </Link>
                            </ScrollReveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
