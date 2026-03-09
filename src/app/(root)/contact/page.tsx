import React from 'react'

const ContactPage = () => {
    return (
        <div className="min-h-screen bg-background pt-32 pb-24">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-16 space-y-4">
                    <p className="text-primary font-bold tracking-[0.3em] uppercase text-xs">Get In Touch</p>
                    <h1 className="text-4xl md:text-6xl font-bold text-accent tracking-tighter brand-text italic">Contact Us</h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div className="space-y-8">
                        <div className="space-y-2">
                            <h3 className="text-xl font-bold text-accent">Visit Our Store</h3>
                            <p className="text-accent/70 leading-relaxed">
                                Sagar Nilgiri Products,<br />
                                Ooty, The Nilgiris,<br />
                                Tamil Nadu, India
                            </p>
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-xl font-bold text-accent">Direct Contact</h3>
                            <p className="text-accent/70 leading-relaxed">
                                care@sagarnilgiriproducts.com<br />
                                +91 (0423) 244-XXXX
                            </p>
                        </div>
                    </div>

                    <form className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold tracking-widest text-accent/40 px-1">Full Name</label>
                            <input
                                type="text"
                                className="w-full px-4 py-4 rounded-2xl border border-secondary bg-background text-accent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                placeholder="John Doe"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold tracking-widest text-accent/40 px-1">Email Address</label>
                            <input
                                type="email"
                                className="w-full px-4 py-4 rounded-2xl border border-secondary bg-background text-accent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                placeholder="john@example.com"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] uppercase font-bold tracking-widest text-accent/40 px-1">Message</label>
                            <textarea
                                className="w-full px-4 py-4 rounded-2xl border border-secondary bg-background text-accent focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all min-h-[150px]"
                                placeholder="How can we help you?"
                            ></textarea>
                        </div>
                        <button className="w-full py-5 bg-accent text-background rounded-2xl font-bold hover:bg-primary transition-all shadow-xl shadow-accent/10 active:scale-95 text-lg">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default ContactPage
