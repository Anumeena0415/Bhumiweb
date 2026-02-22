"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDownIcon } from "@heroicons/react/24/outline"
import { cn } from "@/lib/utils"

const faqs = [
    {
        question: "What is a carbon credit?",
        answer: "A carbon credit is a certificate representing the reduction or removal of one metric ton of carbon dioxide (or equivalent greenhouse gas) from the atmosphere. These are issued to projects that demonstrably improve environmental value."
    },
    {
        question: "How do farmers earn from Bhumicred?",
        answer: "Farmers earn by adopting carbon-sequestering practices on their land. Bhumicred verifies these impacts, generates carbon tokens, and sells them on global markets. The revenue is then distributed directly to the farmer's digital wallet."
    },
    {
        question: "Is there any fee to join?",
        answer: "Registration on Bhumicred is free for both individual farmers and government bodies. We work on a success-fee model where a small percentage is deducted from the credit sales to cover assessment and platform costs."
    },
    {
        question: "How long does the verification process take?",
        answer: "The initial assessment usually takes 2-4 weeks, depending on land size and documents available. Once verification is complete, credit generation happens annually based on seasonal monitoring."
    },
    {
        question: "Who manages the verification?",
        answer: "Bhumicred uses a combination of satellite remote sensing, ground-level assessment by certified agents, and independent 3rd-party audits to ensure international standard compliance."
    }
]

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    return (
        <section id="faq" className="py-24 bg-transparent">
            <div className="container mx-auto px-4 md:px-6 max-w-3xl">
                <div className="text-center mb-16">
                    <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Questions?</h2>
                    <h3 className="text-4xl font-black text-eco-foreground">Frequently Asked <span className="text-primary italic">Questions</span></h3>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border border-primary/10 rounded-3xl overflow-hidden shadow-sm">
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-eco-background transition-colors"
                            >
                                <span className="font-bold text-lg text-eco-foreground">{faq.question}</span>
                                <ChevronDownIcon className={cn(
                                    "w-5 h-5 text-primary transition-transform duration-300",
                                    openIndex === index ? "rotate-180" : ""
                                )} />
                            </button>
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-8 pb-6 text-eco-foreground/60 leading-relaxed border-t border-primary/5 pt-4">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
