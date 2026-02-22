"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/Button"
import { cn } from "@/lib/utils"




export default function Registration() {
    const [activeTab, setActiveTab] = useState<"farmer" | "govt" | "corporate">("farmer");
    const [isSubmitted, setIsSubmitted] = useState(false);

    if (isSubmitted) {
        return (
            <section id="register" className="py-24 md:py-32 relative overflow-hidden">
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-2xl mx-auto glass p-12 md:p-20 rounded-[60px] text-center border-white/50"
                    >
                        <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-white text-5xl mx-auto mb-10 shadow-2xl">
                            ✓
                        </div>
                        <h3 className="text-4xl md:text-5xl font-black text-eco-foreground mb-6">Application Received!</h3>
                        <p className="text-xl text-eco-foreground/60 mb-10 font-medium whitespace-pre-line">
                            Thank you for joining BHUMICRED. Our verification team will review your details and contact you via mobile/email within 48 hours.
                        </p>
                        <Button onClick={() => setIsSubmitted(false)} variant="outline" className="px-10">Back to Top</Button>
                    </motion.div>
                </div>
            </section>
        );
    }

    return (
        <section id="register" className="py-24 md:py-32 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="inline-block glass px-4 py-1.5 rounded-full mb-6 border-primary/10">
                            <span className="text-primary font-black tracking-widest uppercase text-[10px]">Onboarding</span>
                        </div>
                        <h3 className="text-4xl md:text-7xl font-black text-eco-foreground mb-8 tracking-tighter">
                            Ready to <span className="text-gradient">Begin?</span>
                        </h3>
                        <p className="text-eco-foreground/50 text-xl font-medium">Select your category and join the movement today.</p>
                    </div>

                    <div className="glass rounded-[32px] md:rounded-[56px] p-1.5 md:p-3 mb-12 shadow-inner border-white/50 flex flex-row max-w-2xl mx-auto overflow-hidden">
                        {(["farmer", "govt", "corporate"] as const).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={cn(
                                    "flex-1 py-3 md:py-5 px-3 md:px-8 rounded-[24px] md:rounded-[40px] text-xs sm:text-base md:text-lg font-black transition-all duration-500 capitalize leading-none",
                                    activeTab === tab
                                        ? "bg-primary text-white shadow-2xl scale-100"
                                        : "text-eco-foreground/50 hover:text-primary hover:bg-white/50 scale-95"
                                )}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Form Area */}
                    <div className="min-h-[400px]">
                        <AnimatePresence mode="wait">
                            {activeTab === "farmer" && <FarmerForm key="farmer" onSubmit={() => setIsSubmitted(true)} />}
                            {activeTab === "govt" && <GovtForm key="govt" onSubmit={() => setIsSubmitted(true)} />}
                            {activeTab === "corporate" && <CorporateForm key="corporate" onSubmit={() => setIsSubmitted(true)} />}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    )
}

function FarmerForm({ onSubmit }: { onSubmit: () => void }) {
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            onSubmit();
        }, 1500);
    };

    return (
        <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
            <div className="space-y-2">
                <label className="text-sm font-bold text-eco-foreground/70 ml-2">Full Name</label>
                <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-eco-background border-none focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="Enter your name" />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-bold text-eco-foreground/70 ml-2">Mobile Number</label>
                <input required type="tel" className="w-full px-6 py-4 rounded-2xl bg-eco-background border-none focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="+91 00000-00000" />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-bold text-eco-foreground/70 ml-2">State</label>
                <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-eco-background border-none focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="e.g. Bihar" />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-bold text-eco-foreground/70 ml-2">District</label>
                <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-eco-background border-none focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="Enter district" />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-bold text-eco-foreground/70 ml-2">Village</label>
                <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-eco-background border-none focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="Enter village" />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-bold text-eco-foreground/70 ml-2">Land Area (Acres)</label>
                <input required type="number" className="w-full px-6 py-4 rounded-2xl bg-eco-background border-none focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="e.g. 5" />
            </div>
            <div className="md:col-span-2 pt-4">
                <Button disabled={isLoading} type="submit" className="w-full shadow-xl text-xl font-black py-5">
                    {isLoading ? "Processing..." : "Complete Registration"}
                </Button>
            </div>
        </motion.form>
    )
}

function GovtForm({ onSubmit }: { onSubmit: () => void }) {
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            onSubmit();
        }, 1500);
    };

    return (
        <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
            <div className="space-y-2">
                <label className="text-sm font-bold text-eco-foreground/70 ml-2">Organization Name</label>
                <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-eco-background border-none focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="e.g. Panchayat Bhawan" />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-bold text-eco-foreground/70 ml-2">Organization Type</label>
                <select className="w-full px-6 py-4 rounded-2xl bg-eco-background border-none focus:ring-2 focus:ring-primary transition-all outline-none appearance-none">
                    <option>Panchayat</option>
                    <option>University</option>
                    <option>State Agency</option>
                    <option>NGO / Trust</option>
                </select>
            </div>
            <div className="space-y-2">
                <label className="text-sm font-bold text-eco-foreground/70 ml-2">Officer Name</label>
                <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-eco-background border-none focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="Enter name" />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-bold text-eco-foreground/70 ml-2">Contact Number</label>
                <input required type="tel" className="w-full px-6 py-4 rounded-2xl bg-eco-background border-none focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="+91" />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-bold text-eco-foreground/70 ml-2">Asset Type</label>
                <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-eco-background border-none focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="e.g. Community Forest" />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-bold text-eco-foreground/70 ml-2">Total Area</label>
                <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-eco-background border-none focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="e.g. 100 Hectares" />
            </div>
            <div className="md:col-span-2 pt-4">
                <Button disabled={isLoading} type="submit" className="w-full shadow-primary-dark/20 shadow-xl text-xl font-black py-5">
                    {isLoading ? "Processing..." : "Register Institution"}
                </Button>
            </div>
        </motion.form>
    )
}

function CorporateForm({ onSubmit }: { onSubmit: () => void }) {
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            onSubmit();
        }, 1500);
    };

    return (
        <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
            <div className="space-y-2">
                <label className="text-sm font-bold text-eco-foreground/70 ml-2">Company Name</label>
                <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-eco-background border-none focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="Enter company name" />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-bold text-eco-foreground/70 ml-2">Contact Person</label>
                <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-eco-background border-none focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="Full name" />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-bold text-eco-foreground/70 ml-2">Corporate Email</label>
                <input required type="email" className="w-full px-6 py-4 rounded-2xl bg-eco-background border-none focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="email@company.com" />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-bold text-eco-foreground/70 ml-2">Carbon Requirement (Annual)</label>
                <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-eco-background border-none focus:ring-2 focus:ring-primary transition-all outline-none" placeholder="e.g. 5000 Tons" />
            </div>
            <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-bold text-eco-foreground/70 ml-2">Message</label>
                <textarea className="w-full px-6 py-4 rounded-2xl bg-eco-background border-none focus:ring-2 focus:ring-primary transition-all outline-none h-32 resize-none" placeholder="How can we help your ESG strategy?" />
            </div>
            <div className="md:col-span-2 pt-4">
                <Button disabled={isLoading} type="submit" className="w-full bg-eco-foreground text-white hover:bg-black shadow-xl text-xl font-black py-5">
                    {isLoading ? "Sending..." : "Send Inquiry"}
                </Button>
            </div>
        </motion.form>
    )
}
