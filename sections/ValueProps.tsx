"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/Button"

export default function ValueProps() {
    return (
        <section id="solutions" className="py-24 md:py-32 relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-24">
                    <div className="inline-block glass px-4 py-1.5 rounded-full mb-6 border-primary/10">
                        <span className="text-primary font-black tracking-widest uppercase text-[10px]">Solutions</span>
                    </div>
                    <h3 className="text-4xl md:text-6xl font-black text-eco-foreground mb-8 tracking-tighter">
                        Tailored for <span className="text-gradient">Every Guardian</span>
                    </h3>
                    <p className="text-eco-foreground/50 text-xl max-w-2xl mx-auto font-medium">
                        Bridging the gap between ecological preservation and economic growth.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Farmers */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="group glass p-10 rounded-[48px] border-white/50 hover:bg-white transition-all duration-500 hover:shadow-2xl flex flex-col"
                    >
                        <div className="w-20 h-20 bg-primary/10 rounded-[28px] flex items-center justify-center text-4xl mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform">👨‍🌾</div>
                        <h4 className="text-3xl font-black text-eco-foreground mb-6 tracking-tight">For Farmers</h4>
                        <p className="text-eco-foreground/60 mb-8 flex-grow leading-relaxed">
                            Earn reliable, long-term income from your land without changing your lifestyle.
                            We handle the science and sales, you get the rewards.
                        </p>
                        <ul className="space-y-4 mb-10">
                            {["₹79/acre basic income", "Zero upfront costs", "Direct-to-bank payouts"].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 font-bold text-eco-foreground/70">
                                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Link href="#register">
                            <Button className="w-full py-5 rounded-2xl group/btn">
                                Join as Farmer
                                <span className="ml-2 group-hover/btn:translate-x-1 transition-transform">→</span>
                            </Button>
                        </Link>
                    </motion.div>

                    {/* Govt */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="group bg-primary p-10 rounded-[48px] shadow-2xl flex flex-col"
                    >
                        <div className="w-20 h-20 bg-white/40 rounded-[28px] flex items-center justify-center text-4xl mb-8 group-hover:scale-110 group-hover:-rotate-3 transition-transform">🏛️</div>
                        <h4 className="text-3xl font-black text-eco-foreground mb-6 tracking-tight">Govt Bodies</h4>
                        <p className="text-eco-foreground/70 mb-8 flex-grow leading-relaxed">
                            Monetize public assets and forest lands efficiently. Full transparency and compliance for transparent governance.
                        </p>
                        <ul className="space-y-4 mb-10">
                            {["Impact dashboard for citizens", "Scientific audit reports", "Sustainable public revenue"].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 font-bold text-eco-foreground/80">
                                    <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Link href="#register">
                            <Button variant="secondary" className="w-full py-5 rounded-2xl border-none text-eco-foreground group/btn">
                                Institutional Setup
                                <span className="ml-2 group-hover/btn:translate-x-1 transition-transform">→</span>
                            </Button>
                        </Link>
                    </motion.div>

                    {/* Corporate */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="group glass p-10 rounded-[48px] border-white/50 hover:bg-white transition-all duration-500 hover:shadow-2xl flex flex-col"
                    >
                        <div className="w-20 h-20 bg-primary/10 rounded-[28px] flex items-center justify-center text-4xl mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform">🏢</div>
                        <h4 className="text-3xl font-black text-eco-foreground mb-6 tracking-tight">Corporate Buyers</h4>
                        <p className="text-eco-foreground/60 mb-8 flex-grow leading-relaxed">
                            Meet your CSR and Net-Zero goals with high-quality, verified carbon credits directly from the source.
                        </p>
                        <ul className="space-y-4 mb-10">
                            {["Asset-backed digital credits", "Full traceability (Blockchain)", "ESG compliance reporting"].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 font-bold text-eco-foreground/70">
                                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <Link href="#register">
                            <Button variant="outline" className="w-full py-5 rounded-2xl group/btn">
                                Join the Movement
                                <span className="ml-2 group-hover/btn:translate-x-1 transition-transform">→</span>
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section >
    )
}
