'use client';

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-background pt-32 pb-24">
            <div className="container mx-auto px-6">
                <div className="max-w-3xl mx-auto text-center space-y-12">
                    <div className="space-y-4">
                        <p className="text-primary font-bold tracking-[0.3em] uppercase text-xs">Our Story</p>
                        <h1 className="text-4xl md:text-6xl font-bold text-accent tracking-tighter brand-text italic">About MyStore</h1>
                    </div>

                    <div className="space-y-8 text-xl text-accent/70 leading-relaxed font-medium">
                        <p>
                            We are dedicated to providing the finest lifestyle essentials for the modern individual.
                            From minimalist timepieces to premium audio gear, our collection is curated with
                            uncompromising attention to quality and design.
                        </p>
                        <p>
                            Founded in 2024, our mission is to elevate your everyday experiences through
                            thoughtfully designed products that blend aesthetics with functionality.
                        </p>
                    </div>

                    <div className="pt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-secondary/50">
                        <div>
                            <p className="text-3xl font-bold text-primary">2024</p>
                            <p className="text-[10px] uppercase tracking-widest font-bold opacity-40">Est.</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-primary">50+</p>
                            <p className="text-[10px] uppercase tracking-widest font-bold opacity-40">Products</p>
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-primary">10k</p>
                            <p className="text-[10px] uppercase tracking-widest font-bold opacity-40">Customers</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
