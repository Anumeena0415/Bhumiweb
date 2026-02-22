import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const HowItWorks = () => {
    const { t } = useLanguage();
    const steps = [
        {
            title: t('howItWorks.steps.0.title'),
            description: t('howItWorks.steps.0.desc'),
            icon: "🛰️"
        },
        {
            title: t('howItWorks.steps.1.title'),
            description: t('howItWorks.steps.1.desc'),
            icon: "🌱"
        },
        {
            title: t('howItWorks.steps.2.title'),
            description: t('howItWorks.steps.2.desc'),
            icon: "📊"
        },
        {
            title: t('howItWorks.steps.3.title'),
            description: t('howItWorks.steps.3.desc'),
            icon: "🤝"
        },
        {
            title: t('howItWorks.steps.4.title'),
            description: t('howItWorks.steps.4.desc'),
            icon: "💰"
        }
    ];

    return (
        <SectionWrapper id="how-it-works" className="bg-white/80 backdrop-blur-md">
            <div className="tecenter max-w-3xl mx-auto mb-16 text-center">
                <h2 className="text-primary text-lg font-semibold tracking-wider uppercase mb-3">{t('howItWorks.sectionTitle')}</h2>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">{t('howItWorks.mainTitle')}</h3>
            </div>

            <div className="relative">
                {/* Timeline Line (Desktop) */}
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="hidden md:block absolute top-1/2 left-0 h-1 bg-gray-200 -z-0 transform -translate-y-1/2 origin-left"
                />

                <div className="grid md:grid-cols-5 gap-8 relative z-10">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group relative flex flex-col items-center text-center p-6 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-white/50 hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-500"
                        >
                            {/* Step Number Badge */}
                            <div className="absolute top-4 right-4 text-xs font-bold text-gray-300 group-hover:text-primary transition-colors">
                                0{index + 1}
                            </div>

                            {/* Icon */}
                            <div className="w-16 h-16 rounded-full bg-primary/5 group-hover:bg-primary/10 flex items-center justify-center text-3xl mb-4 transition-colors duration-300">
                                {step.icon}
                            </div>

                            {/* Content */}
                            <h4 className="font-bold text-lg mb-3 text-gray-900 group-hover:text-primary transition-colors">{step.title}</h4>
                            <p className="text-sm text-gray-600 leading-relaxed max-w-[250px] mx-auto">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
};

export default HowItWorks;
