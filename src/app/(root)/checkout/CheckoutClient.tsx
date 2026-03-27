'use client';

import { CheckCircle2, CreditCard, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";

export default function CheckoutClient() {
    return (
        <div className="min-h-screen bg-background pt-32 pb-24">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left Side: Forms */}
                    <div className="space-y-12">
                        <div className="space-y-4">
                            <h1 className="text-4xl font-bold tracking-tight text-accent">Checkout</h1>
                            <div className="flex gap-4 p-4 bg-secondary/10 rounded-2xl border border-secondary/20">
                                <ShieldCheck className="w-5 h-5 text-primary" />
                                <p className="text-xs font-medium text-accent/70">Secure SSL encrypted checkout. Your data is protected.</p>
                            </div>
                        </div>

                        {/* Step 1: Shipping */}
                        <section className="space-y-6">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-accent text-background flex items-center justify-center font-bold text-sm">1</div>
                                <h2 className="text-xl font-bold text-accent uppercase tracking-widest text-xs">Shipping Information</h2>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-bold tracking-widest text-accent/40 px-1">First Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-secondary bg-background outline-none focus:ring-2 focus:ring-primary/20" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-bold tracking-widest text-accent/40 px-1">Last Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-secondary bg-background outline-none focus:ring-2 focus:ring-primary/20" />
                                </div>
                                <div className="col-span-2 space-y-2">
                                    <label className="text-[10px] uppercase font-bold tracking-widest text-accent/40 px-1">Address</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-secondary bg-background outline-none focus:ring-2 focus:ring-primary/20" />
                                </div>
                            </div>
                        </section>

                        {/* Step 2: Payment */}
                        <section className="space-y-6">
                            <div className="flex items-center gap-3 text-accent/30">
                                <div className="w-8 h-8 rounded-full bg-secondary/30 flex items-center justify-center font-bold text-sm">2</div>
                                <h2 className="text-xl font-bold uppercase tracking-widest text-xs">Payment Method</h2>
                            </div>
                        </section>
                    </div>

                    {/* Right Side: Order Summary */}
                    <div className="lg:sticky lg:top-32 h-fit space-y-8">
                        <div className="bg-secondary/10 rounded-[2.5rem] p-8 md:p-10 border border-secondary/20 space-y-8">
                            <h3 className="text-xl font-bold text-accent">Order Summary</h3>

                            <div className="space-y-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-accent/60">Subtotal</span>
                                    <span className="font-bold text-accent">₹0.00</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-accent/60">Shipping</span>
                                    <span className="text-primary font-bold">FREE</span>
                                </div>
                                <div className="pt-4 border-t border-secondary flex justify-between">
                                    <span className="font-bold text-accent">Total</span>
                                    <span className="text-2xl font-bold text-primary">₹0.00</span>
                                </div>
                            </div>

                            <button className="w-full py-5 bg-accent text-background rounded-2xl font-bold hover:bg-primary transition-all shadow-xl shadow-accent/10 active:scale-95 text-lg">
                                Complete Purchase
                            </button>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 p-4 bg-background border border-secondary/20 rounded-2xl">
                                <Truck className="w-4 h-4 text-primary" />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-accent/60">Express Delivery</span>
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-background border border-secondary/20 rounded-2xl">
                                <CreditCard className="w-4 h-4 text-primary" />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-accent/60">Secure Payment</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
