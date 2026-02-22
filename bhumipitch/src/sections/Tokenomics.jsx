import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { FaCoins, FaExchangeAlt, FaLeaf, FaLock, FaChartLine } from 'react-icons/fa';

const Tokenomics = () => {
    const { t } = useLanguage();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <SectionWrapper id="tokenomics" className="bg-gradient-to-br from-gray-900 via-primary-dark to-gray-900 text-white relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] opacity-30"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px] opacity-30"></div>
            </div>

            <div className="relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-secondary text-lg font-semibold tracking-wider uppercase mb-3"
                    >
                        {t('tokenomics.sectionTitle')}
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
                    >
                        {t('tokenomics.mainTitle')}
                    </motion.h3>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-gray-300 text-lg leading-relaxed"
                    >
                        {t('tokenomics.desc')}
                    </motion.p>
                </div>

                {/* Core Principles */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 gap-8 mb-20"
                >
                    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
                        <h4 className="text-xl font-bold mb-6 flex items-center gap-3 text-white">
                            <FaLock className="text-secondary" /> Key Principles
                        </h4>
                        <ul className="space-y-4">
                            {t('tokenomics.principles').map((point, i) => (
                                <motion.li key={i} variants={itemVariants} className="flex items-start gap-3">
                                    <span className="text-green-500 mt-1">✓</span>
                                    <span className="text-gray-300">{point}</span>
                                </motion.li>
                            ))}
                        </ul>
                        <div className="mt-6 pt-6 border-t border-white/10 text-sm text-gray-400 italic">
                            {t('tokenomics.comparison')}
                        </div>
                    </div>

                    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors">
                        <h4 className="text-xl font-bold mb-6 flex items-center gap-3 text-white">
                            <FaChartLine className="text-secondary" /> Why It Matters
                        </h4>
                        <p className="text-gray-300 mb-6">{t('tokenomics.importance.initial')}</p>
                        <ul className="space-y-4">
                            {t('tokenomics.importance.points').map((point, i) => (
                                <motion.li key={i} variants={itemVariants} className="flex items-start gap-3">
                                    <span className="text-secondary mt-1">➜</span>
                                    <span className="text-gray-300">{point}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </motion.div>

                {/* Token Lifecycle Visual */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden"
                >
                    <div className="text-center mb-12">
                        <h4 className="text-2xl font-bold text-white">{t('tokenomics.system.title')}</h4>
                        <p className="text-gray-400 mt-2">{t('tokenomics.system.summary')}</p>
                    </div>

                    <div className="relative">
                        {/* Connecting Line */}
                        <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-primary md:-translate-x-1/2 rounded-full opacity-30"></div>

                        <div className="space-y-12 relative z-10">
                            {t('tokenomics.system.steps').map((step, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }}
                                    className={`flex items-center gap-6 md:gap-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                                >
                                    {/* Content Side */}
                                    <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'} pl-12 md:pl-0`}>
                                        <div className="bg-gray-800/50 p-4 rounded-xl border border-white/5 inline-block hover:border-secondary/50 transition-colors shadow-lg">
                                            <span className="font-medium text-gray-200">{step}</span>
                                        </div>
                                    </div>

                                    {/* Center Node */}
                                    <div className="absolute left-[4px] md:left-1/2 w-8 h-8 rounded-full bg-gray-900 border-2 border-secondary flex items-center justify-center font-bold text-xs text-secondary shadow-[0_0_15px_rgba(255,255,255,0.2)] z-20 md:-translate-x-1/2">
                                        {i + 1}
                                    </div>

                                    {/* Empty Side for alignment */}
                                    <div className="flex-1 hidden md:block"></div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </SectionWrapper>
    );
};

export default Tokenomics;
