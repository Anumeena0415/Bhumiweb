"use client"

import { motion } from "framer-motion"
import { HOW_IT_WORKS_STEPS } from "@/constants"

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 md:py-32 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-block glass px-4 py-1.5 rounded-full mb-6 border-primary/10">
                            <span className="text-primary font-black tracking-widest uppercase text-[10px]">The Roadmap</span>
                        </div>
                        <h3 className="text-4xl md:text-6xl font-black text-eco-foreground mb-8 tracking-tighter leading-tight">
                            A Seamless Journey to <br /><span className="text-gradient italic">Sustainability</span>
                        </h3>
                        <p className="text-eco-foreground/50 text-xl font-medium">
                            We&apos;ve simplified the complex world of climate finance into a transparent six-step journey.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12 relative">
                    {HOW_IT_WORKS_STEPS.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass p-10 rounded-[48px] hover:bg-white hover:shadow-[0_30px_60px_-15px_rgba(5,150,105,0.1)] transition-all duration-500 border-white/50 group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-8">
                                <div className="text-8xl font-black text-primary/5 select-none leading-none group-hover:text-primary/10 transition-colors group-hover:scale-110 duration-700">
                                    {index + 1}
                                </div>
                            </div>

                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-black text-3xl mb-10 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-inner group-hover:rotate-6">
                                    {index + 1}
                                </div>
                                <h4 className="text-2xl font-black text-eco-foreground mb-4 group-hover:text-primary transition-colors tracking-tight">{step.title}</h4>
                                <p className="text-eco-foreground/50 leading-relaxed font-sm">
                                    {step.description}
                                </p>
                            </div>

                            {/* Bottom decorative bar */}
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1.5 bg-primary transition-all duration-500 group-hover:w-full" />
                        </motion.div>
                    ))}
                </div>
            </div>


        </section>
    )
}
