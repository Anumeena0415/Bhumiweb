import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { HiArrowRight, HiDownload } from 'react-icons/hi';

import { useLanguage } from '../context/LanguageContext';

const Hero = () => {
    const { t } = useLanguage();

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Transparent Background */}
            <div className="absolute inset-0 z-0 bg-transparent" />

            {/* Animated Elements */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 5, -5, 0],
                    opacity: [0.1, 0.2, 0.1]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-primary/20 rounded-full blur-3xl z-0"
            />
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    x: [0, 50, 0],
                    opacity: [0.1, 0.15, 0.1]
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-40 -left-40 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl z-0"
            />

            <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto bg-white/60 backdrop-blur-md rounded-3xl p-8 shadow-lg border border-white/40 hover:border-primary/50 hover:shadow-primary/20 hover:shadow-2xl transition-all duration-500"
                >
                    <motion.h1
                        className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight text-primary-dark"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        {t('hero.headline')}
                    </motion.h1>
                    <p className="text-xl md:text-2xl text-text-secondary mb-10 max-w-2xl mx-auto leading-relaxed">
                        {t('hero.subtext')}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button size="lg" icon={HiDownload}>
                            {t('hero.cta')}
                        </Button>
                        <Button variant="secondary" size="lg" icon={HiArrowRight} onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                            {t('hero.secondaryCta')}
                        </Button>
                    </div>
                </motion.div>

                {/* Dashboard Preview / Mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-16 md:mt-24 relative max-w-5xl mx-auto"
                >
                    <div className="relative rounded-xl overflow-hidden shadow-2xl border border-white/50 bg-white/50 backdrop-blur-sm p-2">
                        <img
                            src="https://placehold.co/1200x800/e2e8f0/3f6b57?text=BhumiCred+Dashboard+Preview"
                            alt="BhumiCred Platform Dashboard"
                            className="rounded-lg w-full h-auto"
                        />

                        {/* Floating Cards Mockup */}
                        <div className="absolute -right-8 -bottom-10 md:right-10 md:bottom-10 bg-white p-4 rounded-xl shadow-xl border border-gray-100 hidden md:block animate-bounce-slow">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                    <span className="font-bold">✓</span>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Credits Generated</p>
                                    <p className="font-bold text-gray-800">+1,240 tCO2e</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
