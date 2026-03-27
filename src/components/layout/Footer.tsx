import ScrollReveal from "@/components/ui/ScrollReveal";
import Link from "next/link";
import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-secondary/20 border-t border-secondary py-16 text-accent overflow-hidden font-primary">
            <div className="container mx-auto px-6">
                <ScrollReveal direction="up" distance={30} stagger={0.1}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold tracking-tighter text-accent leading-none">
                                SAGAR NILGIRI<br />
                                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-accent/60">Products</span>
                            </h3>
                            <p className="text-accent text-sm leading-relaxed font-medium">
                                "Authentic mountain treasures directly from the Nilgiri hills. Fine oils, hand-picked spices, and premium Ooty chocolates since 1967."
                            </p>
                            <div className="flex gap-4 pt-2">
                                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                                    <Link key={i} href="#" className="p-2.5 bg-white border border-accent/10 rounded-xl text-accent hover:bg-primary hover:text-background transition-all">
                                        <Icon className="w-4 h-4" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                        
                        <div>
                            <h4 className="font-bold mb-8 uppercase tracking-[0.3em] text-[10px] text-accent">Collections</h4>
                            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-accent/70">
                                <li className="hover:text-primary cursor-pointer transition-colors">The Oil Room</li>
                                <li className="hover:text-primary cursor-pointer transition-colors">Spice Garden</li>
                                <li className="hover:text-primary cursor-pointer transition-colors">Tea & Coffee</li>
                                <li className="hover:text-primary cursor-pointer transition-colors">Ooty Chocolates</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold mb-8 uppercase tracking-[0.3em] text-[10px] text-accent">Support</h4>
                            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-accent/70">
                                <li className="hover:text-primary cursor-pointer transition-colors">Our Story</li>
                                <li className="hover:text-primary cursor-pointer transition-colors">Contact Us</li>
                                <li className="hover:text-primary cursor-pointer transition-colors">Shipping Policy</li>
                                <li className="hover:text-primary cursor-pointer transition-colors">Returns & Refunds</li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold mb-8 uppercase tracking-[0.3em] text-[10px] text-accent">Newsletter</h4>
                            <div className="flex flex-col gap-4">
                                <p className="text-xs font-bold text-accent/60 leading-relaxed">Join our mailing list for updates on seasonal harvests and mountain news.</p>
                                <div className="space-y-3">
                                    <input
                                        type="email"
                                        placeholder="Email Address"
                                        className="w-full px-6 py-4 rounded-2xl border border-accent/10 bg-white text-xs font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-accent"
                                    />
                                    <button className="w-full px-6 py-4 bg-accent text-background rounded-2xl text-xs font-bold uppercase tracking-widest hover:bg-primary transition-all shadow-lg shadow-accent/10">
                                        Join The Club
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>

                <ScrollReveal direction="up" distance={20} delay={0.3}>
                    <div className="mt-20 pt-10 border-t border-accent/10">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-bold tracking-widest uppercase text-accent/60 text-center md:text-left">
                            <div className="space-y-1">
                                <p>© 2024 SAGAR NILGIRI PRODUCTS.</p>
                                <p className="text-[8px] opacity-70">Heritage Quality Since 1967 • Made in the Hills</p>
                            </div>
                            
                            <div className="flex flex-wrap justify-center gap-8 md:gap-12">
                                <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
                                <Link href="#" className="hover:text-primary transition-colors">Terms of Use</Link>
                                <Link href="#" className="hover:text-primary transition-colors">Cookies</Link>
                            </div>

                            <div className="flex items-center gap-2 opacity-100">
                                <span className="w-8 h-[1px] bg-accent/20"></span>
                                <p className="text-[8px] text-accent">Crafted for Purity</p>
                                <span className="w-8 h-[1px] bg-accent/20"></span>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </footer>
    );
}
