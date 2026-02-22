"use client"

import { motion } from "framer-motion"
import {
    MagnifyingGlassIcon,
    WalletIcon,
    ChartBarIcon,
    ShieldCheckIcon,
    CpuChipIcon,
    ScaleIcon
} from "@heroicons/react/24/outline"

const features = [
    {
        title: "Land Verification System",
        description: "Multi-layered verification process combining satellite data, ground truth, and legal title checks.",
        icon: MagnifyingGlassIcon,
    },
    {
        title: "Digital Wallet",
        description: "Secure custodial wallet for storing, managing, and tradings your carbon tokens directly.",
        icon: WalletIcon,
    },
    {
        title: "Scientific Assessment",
        description: "Advanced algorithms to calculate precise carbon sequestration based on land type and practices.",
        icon: CpuChipIcon,
    },
    {
        title: "Marketplace Trading",
        description: "Direct access to a liquid market where verified buyers can purchase your green assets.",
        icon: ScaleIcon,
    },
    {
        title: "Compliance Monitoring",
        description: "Continuous monitoring to ensure projects remain in compliance with global standards.",
        icon: ShieldCheckIcon,
    },
    {
        title: "Impact Reporting",
        description: "Detailed analytics and reporting for both sellers and buyers to track environmental impact.",
        icon: ChartBarIcon,
    },
]

export default function Features() {
    return (
        <section id="features" className="py-24 bg-transparent">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Platform Features</h2>
                        <h3 className="text-4xl md:text-5xl font-black text-eco-foreground mb-6">
                            Powerful <span className="text-primary italic">Infrastructure</span> for Climate Finance
                        </h3>
                        <p className="text-eco-foreground/60 text-lg">
                            Everything you need to participate in the global carbon economy, all in one centralized platform.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-8 rounded-[40px] bg-eco-background border border-primary/5 hover:border-primary/20 hover:shadow-xl transition-all duration-300 group"
                        >
                            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-primary transition-colors">
                                <feature.icon className="w-8 h-8 text-primary group-hover:text-eco-foreground transition-colors" />
                            </div>
                            <h4 className="text-xl font-bold text-eco-foreground mb-4 group-hover:text-primary transition-colors">
                                {feature.title}
                            </h4>
                            <p className="text-eco-foreground/60 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
