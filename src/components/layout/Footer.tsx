import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Footer() {
    return (
        <footer className="bg-secondary/20 border-t border-secondary py-16 text-accent overflow-hidden">
            <div className="container mx-auto px-6">
                <ScrollReveal direction="up" distance={30} stagger={0.1}>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold italic brand-text tracking-tighter text-accent">Sagar <span className="text-primary">Nilgiri</span> Products</h3>
                            <p className="text-accent/70 text-sm leading-relaxed">
                                Authentic mountain treasures directly from Ooty. Fine oils, spices, and premium chocolates since 1967.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs opacity-50">Shop</h4>
                            <ul className="space-y-3 text-sm">
                                <li className="hover:text-primary cursor-pointer transition-colors">New Arrivals</li>
                                <li className="hover:text-primary cursor-pointer transition-colors">Bestsellers</li>
                                <li className="hover:text-primary cursor-pointer transition-colors">Accessories</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs opacity-50">Company</h4>
                            <ul className="space-y-3 text-sm">
                                <li className="hover:text-primary cursor-pointer transition-colors">About Us</li>
                                <li className="hover:text-primary cursor-pointer transition-colors">Contact</li>
                                <li className="hover:text-primary cursor-pointer transition-colors">Careers</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs opacity-50">Newsletter</h4>
                            <div className="flex flex-col gap-3">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full px-4 py-3 rounded-xl border border-secondary bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                />
                                <button className="w-full px-4 py-3 bg-accent text-background rounded-xl text-sm font-bold hover:bg-primary transition-colors">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>

                <ScrollReveal direction="up" distance={20} delay={0.5}>
                    <div className="mt-16 pt-8 border-t border-secondary/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs tracking-widest uppercase opacity-50">
                        <p>© 2024 Sagar Nilgiri Products. All rights reserved.</p>
                        <div className="flex gap-8">
                            <span>Privacy Policy</span>
                            <span>Terms of Service</span>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </footer>
    );
}
