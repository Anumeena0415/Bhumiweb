import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { HiCheckCircle } from 'react-icons/hi';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const Solution = () => {
    const { t } = useLanguage();
    const features = t('solution.features');

    return (
        <SectionWrapper id="solution" className="relative overflow-hidden bg-primary-dark/85 backdrop-blur-md text-white">
            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                <div>
                    <div className="inline-block py-1 px-3 rounded-full bg-white/10 text-white/80 font-medium text-sm mb-6 border border-white/20">
                        {t('solution.tag')}
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">
                        {t('solution.title')}
                    </h2>
                    <p className="text-white/70 text-lg mb-8 leading-relaxed">
                        {t('solution.desc')}
                    </p>

                    <ul className="space-y-4">
                        {features.map((feature, idx) => (
                            <motion.li
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex items-center gap-4 p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 hover:border-primary/50 hover:shadow-primary/20 transition-all duration-300 shadow-lg"
                            >
                                <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                                    <HiCheckCircle className="text-xl" />
                                </div>
                                <span className="text-xl font-bold drop-shadow-md text-white">{feature}</span>
                            </motion.li>
                        ))}
                    </ul>
                </div>

                <div className="relative">
                    {/* Abstract Visual Representation */}
                    <div className="relative z-10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
                        {/* Central Hub */}
                        <div className="bg-white/10 rounded-xl p-6 mb-6 text-center border border-white/10">
                            <div className="w-16 h-16 mx-auto bg-green-500 rounded-full flex items-center justify-center text-3xl shadow-lg shadow-green-500/50 mb-4">
                                🌍
                            </div>
                            <h3 className="text-2xl font-bold mb-2 text-white drop-shadow-md">{t('solution.hub.title')}</h3>
                            <p className="text-white/80 text-sm font-medium">{t('solution.hub.subtitle')}</p>
                        </div>

                        {/* Connecting Nodes */}
                        <Nodes />
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -top-10 -right-10 w-64 h-64 bg-green-500/20 rounded-full blur-3xl z-0" />
                    <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl z-0" />
                </div>
            </div>
        </SectionWrapper>
    );
};

const Nodes = () => {
    const { t } = useLanguage();
    const nodes = [
        { label: t('solution.nodes.farmers'), icon: "👨‍🌾" },
        { label: t('solution.nodes.govt'), icon: "🏛️" },
        { label: t('solution.nodes.verification'), icon: "🛰️" },
        { label: t('solution.nodes.buyers'), icon: "🏭" },
    ];

    return (
        <div className="grid grid-cols-2 gap-4">
            {nodes.map((node, idx) => (
                <div key={idx} className="bg-white/5 p-4 rounded-lg text-center border border-white/5 hover:border-green-500/50 transition-colors">
                    <div className="text-2xl mb-2">{node.icon}</div>
                    <div className="font-bold text-sm">{node.label}</div>
                </div>
            ))}
        </div>
    );
};

export default Solution;
