import ScrollReveal from "@/components/ui/ScrollReveal";
import { Users, Award, Eye, Zap, ShoppingBag } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-background pt-32 pb-24">
            <div className="container mx-auto px-6">
                {/* Hero Section */}
                <div className="max-w-4xl mx-auto text-center space-y-8 mb-24">
                    <ScrollReveal direction="up" distance={30}>
                        <div className="space-y-4">
                            <p className="text-primary font-bold tracking-[0.3em] uppercase text-xs">Since 1967</p>
                            <h1 className="text-5xl md:text-7xl font-bold text-accent tracking-tighter brand-text">
                                Sagar Nilgiri Products
                            </h1>
                            <p className="text-xl md:text-2xl text-accent/80 font-medium max-w-2xl mx-auto leading-relaxed">
                                Your one-stop shop for authentic Nilgiri treasures, from the heart of the mountains to your doorstep.
                            </p>
                        </div>
                    </ScrollReveal>
                </div>

                {/* History Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start md:items-center mb-32">
                    <ScrollReveal direction="left" distance={50}>
                        <div className="relative h-auto md:aspect-square rounded-3xl overflow-hidden bg-secondary/30 flex items-center justify-center p-8 md:p-12 border border-accent/5">
                            <div className="relative z-10 space-y-6 text-accent">
                                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-accent">Our Legacy</h2>
                                <p className="text-base md:text-lg leading-relaxed font-medium">
                                    Founded in mid-January, 1967 by <span className="text-primary font-bold">Mr. R Ramaswamy Chettiar</span> at Ooty, The Nilgiris.
                                    Originally known as Sagar Super Market, our retail shop began as an exclusive store for unique Nilgiri products.
                                </p>
                                <p className="text-base md:text-lg leading-relaxed font-medium">
                                    Our core focus has always remained on products unique to these Nilgiri Hills—Nilgiri Oil, Tea, and Spices.
                                    Over the decades, we expanded to include Aromatherapy Oils, Forest Honey, Artisan Chocolates, and more.
                                </p>
                            </div>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal direction="right" distance={50} delay={0.2}>
                        <div className="space-y-12">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-3 text-primary">
                                        <span className="text-4xl font-bold">58</span>
                                    </div>
                                    <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold opacity-80">Years of Experience</p>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-3 text-primary">
                                        <Users className="w-6 h-6" />
                                        <span className="text-4xl font-bold">200K+</span>
                                    </div>
                                    <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold opacity-80">Happy Customers</p>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-3 text-primary">
                                        <Award className="w-6 h-6" />
                                        <span className="text-4xl font-bold">100%</span>
                                    </div>
                                    <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold opacity-80">Satisfaction</p>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-3 text-primary">
                                        <ShoppingBag className="w-6 h-6" />
                                        <span className="text-4xl font-bold">50+</span>
                                    </div>
                                    <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold opacity-80">Unique Products</p>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>

                {/* Vision Section */}
                <div className="bg-secondary/20 rounded-3xl p-8 md:p-16 mb-32">
                    <div className="max-w-4xl mx-auto space-y-12">
                        <ScrollReveal direction="up" distance={30}>
                            <div className="flex items-center gap-4 mb-8">
                                <Eye className="w-8 h-8 text-primary" />
                                <h2 className="text-4xl font-bold text-accent brand-text">Our Vision</h2>
                            </div>
                        </ScrollReveal>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-medium text-accent/80 leading-relaxed">
                            <ScrollReveal direction="up" distance={30} delay={0.1}>
                                <p>
                                    Our chain of stores played a prominent role in expanding the market for Nilgiri products that were once unknown to the public.
                                    We take pride in popularizing these unique mountain treasures into beloved products recognized by every visitor to Ooty.
                                </p>
                            </ScrollReveal>
                            <ScrollReveal direction="up" distance={30} delay={0.2}>
                                <p>
                                    The hunger for innovation continues. Today, <span className="text-accent font-bold">Mr. R Chandrasekar</span> (B.A from MCC) and third-generation entrepreneur <span className="text-accent font-bold">Mr. C Deepak</span> (B.Tech Chemical, P.G Diploma in Perfumery) lead the helm, scaling up with modern expertise.
                                </p>
                            </ScrollReveal>
                        </div>
                    </div>
                </div>

                {/* E-Commerce / Future Section */}
                <div className="max-w-4xl mx-auto text-center space-y-12">
                    <ScrollReveal direction="up" distance={30}>
                        <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6">
                            <Zap className="w-8 h-8 text-primary" />
                        </div>
                        <h2 className="text-4xl font-bold text-accent brand-text">The Future of Shopping</h2>
                    </ScrollReveal>

                    <ScrollReveal direction="up" distance={40} delay={0.2}>
                        <div className="space-y-8 text-lg font-medium text-accent/90 leading-relaxed">
                            <p>
                                Sagar E-Commerce has been a long time coming. For over 20 years, we served our customers via VPP (Value Payable Parcel),
                                but today's technology has made delivery nimble and prompt.
                            </p>
                            <p className="text-xl text-accent font-bold">
                                Our online platform brings the best of the Nilgiris directly to your doorsteps,
                                making shopping easier, faster, and more enjoyable than ever.
                            </p>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </div>
    );
}
