"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/Button"
import { SITE_CONFIG } from "@/constants"

export default function Hero() {
    return (
        <section id="home" className="relative pt-32 pb-20 lg:pt-56 lg:pb-32 overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-l-[100px] -z-10 hidden lg:block" />
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                }}
                transition={{ duration: 20, repeat: Infinity }}
                className="absolute -top-24 -left-24 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10"
            />
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-ping" />
            <div className="absolute top-1/2 right-10 w-3 h-3 bg-accent rounded-full animate-bounce" />

            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-12">
                    <div className="flex-1 text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6 shadow-sm border-primary/10">
                                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                                <span className="text-primary font-bold tracking-widest uppercase text-[10px] md:text-xs">
                                    {SITE_CONFIG.tagline}
                                </span>
                            </div>

                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-eco-foreground leading-[1] mb-8 tracking-tighter">
                                Monetize Your <br />
                                <span className="text-gradient italic relative inline-block">
                                    Ecological
                                    <motion.span
                                        initial={{ width: 0 }}
                                        whileInView={{ width: "100%" }}
                                        className="absolute -bottom-2 left-0 h-4 bg-primary/10 -z-10 rounded-full"
                                    />
                                </span>
                                <br /> Footprint
                            </h1>

                            <p className="text-xl md:text-2xl text-eco-foreground/70 mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                                The institutional-grade infrastructure for land-based carbon credits. We empower land owners to participate in the $100B global climate market.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
                                <Link href="#register" className="w-full sm:w-auto">
                                    <Button size="lg" className="w-full text-xl px-10 py-5 rounded-2xl group">
                                        Start Earning
                                        <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                                    </Button>
                                </Link>
                                <Link href="#contact" className="w-full sm:w-auto">
                                    <Button variant="outline" size="lg" className="w-full text-lg px-8 py-5 rounded-2xl">
                                        Institutional Inquiry
                                    </Button>
                                </Link>
                            </div>

                            <div className="mt-16 flex flex-wrap items-center justify-center lg:justify-start gap-10">
                                <div className="w-full lg:w-auto mb-4 lg:mb-0 text-center lg:text-left">
                                    <span className="text-primary-dark font-black text-xs uppercase tracking-[0.3em]">Target December 2026</span>
                                </div>
                                {[
                                    { label: "Farmers Registered", value: "250+" },
                                    { label: "Acres Verified", value: "10,000+" },
                                    { label: "Payouts Distributed", value: "₹30 Lac+" },
                                ].map((stat, i) => (
                                    <motion.div
                                        key={stat.label}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 + (i * 0.1) }}
                                        className="flex flex-col items-center lg:items-start"
                                    >
                                        <span className="text-2xl md:text-3xl font-black text-eco-foreground">{stat.value}</span>
                                        <span className="text-[10px] uppercase font-black tracking-[0.2em] text-primary-dark">{stat.label}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    <div className="flex-1 relative w-full max-w-2xl">
                        <motion.div
                            initial={{ rotate: -5, opacity: 0, y: 50 }}
                            animate={{ rotate: 3, opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="relative aspect-[4/5] md:aspect-square glass rounded-[60px] shadow-[0_50px_100px_-20px_rgba(5,150,105,0.2)] p-6 overflow-hidden"
                        >
                            {/* Using a placeholder gradient for now, can replace with generated image later */}
                            <div className="w-full h-full rounded-[40px] bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center relative overflow-hidden group/inner">
                                <motion.div
                                    animate={{
                                        scale: [1, 1.1, 1],
                                        rotate: [0, 5, 0]
                                    }}
                                    transition={{ duration: 10, repeat: Infinity }}
                                    className="absolute inset-0 opacity-30 pointer-events-none"
                                >
                                    <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-[100px] transform -translate-x-12 -translate-y-12" />
                                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-[100px] transform translate-x-12 translate-y-12" />
                                </motion.div>

                                <div className="text-white text-center p-8 z-10">
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: [-5, 5, -5] }}
                                        className="w-28 h-28 bg-white/20 backdrop-blur-2xl rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-2xl border border-white/30"
                                    >
                                        <span className="text-6xl font-black">₹</span>
                                    </motion.div>
                                    <h3 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter leading-none">Bharat Carbon <br /> Token</h3>
                                    <p className="text-primary-light font-black text-xl md:text-2xl uppercase tracking-[0.2em]">Verified Impact</p>
                                </div>

                                {/* Simulated scanning animation */}
                                <motion.div
                                    animate={{ top: ["0%", "100%", "0%"] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                                    className="absolute left-0 w-full h-1 bg-white/20 blur-sm z-20 pointer-events-none"
                                />
                            </div>
                        </motion.div>

                        {/* Floating stats card */}
                        <motion.div
                            initial={{ x: 50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="absolute -bottom-8 -right-8 glass p-8 rounded-[32px] shadow-2xl border-white/50 hidden md:block z-30"
                        >
                            <div className="flex items-center gap-5">
                                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                                    <div className="w-8 h-8 bg-primary rounded-full animate-pulse shadow-[0_0_20px_rgba(5,150,105,0.5)]" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-eco-foreground/40 uppercase tracking-[0.2em] mb-1">Live Valuation</p>
                                    <p className="text-3xl font-black text-eco-foreground">₹3,180.25</p>
                                    <p className="text-green-500 font-bold text-sm flex items-center gap-1">
                                        <span>↑</span> 18.5% today
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Farmer Card */}
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-10 -left-10 glass p-5 rounded-3xl shadow-xl border-white/50 hidden lg:flex items-center gap-4 z-30"
                        >
                            <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center font-bold text-xl">👨‍🌾</div>
                            <div>
                                <p className="text-[10px] font-bold text-eco-foreground/40 uppercase">New Payout</p>
                                <p className="text-lg font-black text-eco-foreground">+ ₹12,400</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}
