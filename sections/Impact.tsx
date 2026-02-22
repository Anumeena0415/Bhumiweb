"use client"

import { motion } from "framer-motion"
import { HeartIcon, SunIcon, TrophyIcon, UserGroupIcon } from "@heroicons/react/24/outline"

const impacts = [
    {
        title: "Rural Income Growth",
        description: "Creating new revenue streams for farming communities, directly improving livelihoods and local economies.",
        icon: UserGroupIcon,
        stat: "₹10,000/acre",
        label: "Potential Yearly Income"
    },
    {
        title: "Sustainable Practices",
        description: "Incentivizing the adoption of regenerative agriculture and sustainable land management at scale.",
        icon: SunIcon,
        stat: "500k+",
        label: "Trees Preserved"
    },
    {
        title: "Climate Action",
        description: "Enabling meaningful participation in global carbon sequestration efforts from the grassroots level.",
        icon: HeartIcon,
        stat: "1M Tons",
        label: "CO2 Sequestrated"
    },
    {
        title: "National Goals",
        description: "Aligning with India's sustainability commitments and supporting net-zero targets for the nation.",
        icon: TrophyIcon,
        stat: "Gold",
        label: "Climate Impact Rating"
    },
]

export default function Impact() {
    return (
        <section id="impact" className="py-24 md:py-32 bg-transparent relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-20">
                    <div className="inline-block glass px-4 py-1.5 rounded-full mb-6 border-primary/10">
                        <span className="text-primary font-black tracking-widest uppercase text-[10px]">Real Results</span>
                    </div>
                    <h3 className="text-4xl md:text-6xl font-black text-eco-foreground mb-8 tracking-tighter">
                        Measurable <span className="text-gradient">Impact</span>
                    </h3>
                    <p className="text-eco-foreground/50 text-xl max-w-2xl mx-auto font-medium">
                        We don&apos;t just talk about sustainability; we deliver it where it matters most.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {impacts.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass p-10 rounded-[48px] border-white/50 hover:bg-white transition-all duration-500 hover:shadow-2xl text-center group"
                        >
                            <div className="w-20 h-20 bg-primary/10 rounded-[32px] flex items-center justify-center mx-auto mb-8 text-primary group-hover:bg-primary group-hover:text-eco-foreground transition-all duration-500 shadow-inner group-hover:scale-110">
                                <item.icon className="w-10 h-10" />
                            </div>
                            <p className="text-3xl font-black text-eco-foreground mb-1">{item.stat}</p>
                            <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-6">{item.label}</p>
                            <h4 className="text-xl font-bold text-eco-foreground mb-4">{item.title}</h4>
                            <p className="text-sm text-eco-foreground/60 leading-relaxed font-medium">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    )
}
