"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/Button"
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from "@heroicons/react/24/outline"

export default function Contact() {
    return (
        <section id="contact" className="py-24 md:py-32 relative overflow-hidden bg-eco-foreground text-white">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-primary-light font-bold tracking-widest uppercase text-sm mb-4">Get In Touch</h2>
                        <h3 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tighter">
                            Let&apos;s Build a <span className="text-primary-light italic">Greener</span> Future Together
                        </h3>
                        <p className="text-primary-light/60 text-xl mb-12 leading-relaxed font-medium">
                            Have questions about carbon credits, land verification, or institutional partnerships? Our team is here to help you navigate the climate economy.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-primary-light shadow-inner">
                                    <EnvelopeIcon className="w-7 h-7" />
                                </div>
                                <div>
                                    <p className="text-xs font-black uppercase tracking-widest text-primary-light/40 mb-1">Email Us</p>
                                    <p className="text-xl font-bold">impact@bhumicred.com</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-primary-light shadow-inner">
                                    <PhoneIcon className="w-7 h-7" />
                                </div>
                                <div>
                                    <p className="text-xs font-black uppercase tracking-widest text-primary-light/40 mb-1">Call Us</p>
                                    <p className="text-xl font-bold">+91 8085270415</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-primary-light shadow-inner">
                                    <MapPinIcon className="w-7 h-7" />
                                </div>
                                <div>
                                    <p className="text-xs font-black uppercase tracking-widest text-primary-light/40 mb-1">HQ Location</p>
                                    <p className="text-xl font-bold">Indore, Madhya Pradesh, India</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="glass p-8 md:p-12 rounded-[56px] border-white/10 bg-white/5 backdrop-blur-3xl shadow-2xl"
                    >
                        <ContactForm />
                    </motion.div>
                </div>
            </div>

            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[150px] -z-10 translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px] -z-10 -translate-x-1/2 translate-y-1/2" />
        </section>
    )
}

function ContactForm() {
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setIsSubmitted(true);
        }, 1500);
    };

    if (isSubmitted) {
        return (
            <div className="text-center py-12">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <div className="w-10 h-10 bg-primary rounded-full animate-pulse shadow-[0_0_20px_rgba(5,150,105,0.5)]" />
                </div>
                <h4 className="text-2xl font-black mb-4">Message Sent!</h4>
                <p className="text-primary-light/60 mb-8">We'll get back to you shortly.</p>
                <Button onClick={() => setIsSubmitted(false)} variant="outline" className="text-white border-white/20 hover:bg-white/10">
                    Send another message
                </Button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white ml-2">Name</label>
                    <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-white/20 border border-white/30 focus:ring-2 focus:ring-primary-light transition-all outline-none text-white placeholder:text-white/70" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white ml-2">Email</label>
                    <input required type="email" className="w-full px-6 py-4 rounded-2xl bg-white/20 border border-white/30 focus:ring-2 focus:ring-primary-light transition-all outline-none text-white placeholder:text-white/70" placeholder="john@company.com" />
                </div>
            </div>
            <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white ml-2">Subject</label>
                <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-white/20 border border-white/30 focus:ring-2 focus:ring-primary-light transition-all outline-none text-white placeholder:text-white/70" placeholder="Institutional Partnership Inquiry" />
            </div>
            <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white ml-2">Message</label>
                <textarea required className="w-full px-6 py-4 rounded-2xl bg-white/20 border border-white/30 focus:ring-2 focus:ring-primary-light transition-all outline-none text-white placeholder:text-white/80 h-40 resize-none" placeholder="Tell us about your project or inquiry..." />
            </div>
            <Button disabled={isLoading} variant="primary" className="w-full py-5 rounded-3xl text-xl font-black shadow-xl">
                {isLoading ? "Sending..." : "Send Message"}
            </Button>
        </form>
    );
}
