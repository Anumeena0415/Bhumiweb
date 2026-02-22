"use client"

import { motion } from "framer-motion"
import { CubeTransparentIcon, ArrowsRightLeftIcon, ShieldCheckIcon } from "@heroicons/react/24/outline"
import Image from "next/image"

export default function TokenSystem() {
    return (
        <section id="tokens" className="py-24 bg-eco-foreground text-white overflow-hidden relative">
            {/* Abstract Background Shapes */}
            <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-[50px] border-white rounded-full" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-primary-light font-bold tracking-widest uppercase text-sm mb-4">Digital Assurance</h2>
                        <h3 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
                            Carbon Impact converted into <span className="text-primary-light italic">Digital Tokens</span>
                        </h3>
                        <p className="text-primary-light/70 text-lg mb-12 leading-relaxed">
                            We convert verified environmental impact into secure, tradable digital units.
                            These are not cryptocurrencies—they are asset-backed representations of real carbon removed from the atmosphere.
                        </p>

                        <div className="space-y-8">
                            <div className="flex gap-6">
                                <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                                    <CubeTransparentIcon className="w-6 h-6 text-primary-light" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold mb-2">Asset-Backed Units</h4>
                                    <p className="text-primary-light/50">Each token represents 1 metric ton of verified carbon sequestration.</p>
                                </div>
                            </div>
                            <div className="flex gap-6">
                                <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                                    <ArrowsRightLeftIcon className="w-6 h-6 text-primary-light" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold mb-2">Instant Liquidity</h4>
                                    <p className="text-primary-light/50">Tradable 24/7 on the BHUMICRED marketplace with instant settlement.</p>
                                </div>
                            </div>
                            <div className="flex gap-6">
                                <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                                    <ShieldCheckIcon className="w-6 h-6 text-primary-light" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold mb-2">Verified Value</h4>
                                    <p className="text-primary-light/50">Audited by international standards to ensure real environmental additionality.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex justify-center"
                    >
                        <div className="relative w-80 h-80 md:w-96 md:h-96">
                            <div className="absolute inset-0 bg-primary-light/20 blur-[100px] rounded-full animate-pulse" />
                            <div className="relative w-full h-full bg-gradient-to-br from-primary to-primary-dark rounded-full shadow-[0_0_80px_rgba(34,197,94,0.3)] flex flex-col items-center justify-center border-4 border-white/20 transform rotate-12 hover:rotate-0 transition-transform duration-700 cursor-help">
                                <div className="w-24 h-24 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center mb-6 shadow-2xl relative">
                                    <Image src="/LOGO.png" alt="Logo" fill className="object-contain p-4" />
                                </div>
                                <div className="text-center px-10">
                                    <p className="text-xs font-bold tracking-widest uppercase text-primary-light mb-1">Impact Token</p>
                                    <p className="text-2xl font-black">BHUMI UNIT</p>
                                    <div className="h-1 w-20 bg-primary-light mx-auto mt-4 rounded-full" />
                                </div>
                            </div>

                            {/* Orbits */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/10 rounded-full animate-[spin_20s_linear_infinite]" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-white/5 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
