"use client"

import { motion } from "framer-motion"
import { CloudIcon, GlobeAltIcon, ShieldCheckIcon, BeakerIcon } from "@heroicons/react/24/outline"

const features = [
    {
        name: "Climate-Tech Infrastructure",
        description: "Built as a robust backbone for the next generation of climate markets, connecting local assets to global demand.",
        icon: CloudIcon,
    },
    {
        name: "Scientific Verification",
        description: "Every credit is backed by rigorous scientific assessment and real-world data verification.",
        icon: BeakerIcon,
    },
    {
        name: "Global Market Access",
        description: "Bridging the gap between rural land owners and international corporate buyers seeking high-quality offsets.",
        icon: GlobeAltIcon,
    },
    {
        name: "Secure Tokenization",
        description: "Digital assurance with asset-backed tokens representing real environmental value.",
        icon: ShieldCheckIcon,
    },
]

export default function About() {
    return (
        <section id="about" className="py-24 md:py-32 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block glass px-4 py-1.5 rounded-full mb-6 border-primary/10">
                            <span className="text-primary font-black tracking-widest uppercase text-[10px]">The Mission</span>
                        </div>
                        <h3 className="text-4xl md:text-6xl font-black text-eco-foreground leading-[1.1] mb-8 tracking-tighter">
                            Democratizing <span className="text-gradient">Environmental</span> Assets for Global Markets.
                        </h3>
                        <p className="text-xl text-eco-foreground/60 mb-10 leading-relaxed font-medium">
                            BHUMICRED provides the critical infrastructure to verify, tokenize, and trade carbon sequestration from local land assets—paving the way for a regenerative economy.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-12">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -5 }}
                                    className="flex gap-5 p-6 rounded-[32px] glass hover:bg-white transition-all group border-white/50"
                                >
                                    <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                                        <feature.icon className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h4 className="font-black text-eco-foreground mb-1 text-lg leading-tight">{feature.name}</h4>
                                        <p className="text-sm text-eco-foreground/50 leading-relaxed">{feature.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative lg:mt-0 mt-12"
                    >
                        <div className="relative z-10 rounded-[60px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(5,150,105,0.2)] bg-primary aspect-[4/5] sm:aspect-square lg:aspect-[4/5] flex items-center justify-center group">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-dark opacity-100 group-hover:scale-110 transition-transform duration-1000" />
                            <div className="text-center p-12 relative z-10">
                                <div className="text-white/10 font-black text-[200px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none">ECO</div>
                                <h4 className="text-white text-4xl md:text-5xl font-black mb-8 tracking-tighter leading-none">Impact First <br />Infrastructure</h4>
                                <p className="text-eco-foreground text-xl leading-relaxed mb-10 font-bold">
                                    &quot;Empowering the guardians of our land through sustainable profitability.&quot;
                                </p>
                                <div className="flex justify-center gap-3">
                                    <div className="w-2 h-2 bg-white/30 rounded-full" />
                                    <div className="w-12 h-2 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
                                    <div className="w-2 h-2 bg-white/30 rounded-full" />
                                </div>
                            </div>
                        </div>
                        {/* Decoration */}
                        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-primary-light/30 rounded-full blur-[120px] -z-10" />
                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 5, repeat: Infinity }}
                            className="absolute -top-10 -left-10 w-40 h-40 border-[20px] border-primary/5 rounded-full -z-10"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
