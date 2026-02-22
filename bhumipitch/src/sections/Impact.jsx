import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { FaLeaf, FaUsers, FaGlobeAsia, FaHandHoldingHeart } from 'react-icons/fa';

const Impact = () => {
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
        <SectionWrapper id="impact" className="bg-white">
            <div className="grid lg:grid-cols-2 gap-16 items-center">

                {/* 1. Real Climate Impact */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-700 font-bold text-sm">
                        <FaLeaf /> Environmental
                    </div>
                    <h2 className="text-4xl font-bold text-gray-900 leading-tight">
                        {t('impact.title')}
                    </h2>
                    <p className="text-xl text-gray-600 leading-relaxed font-light border-l-4 border-green-500 pl-6">
                        {t('impact.statement')}
                    </p>

                    <ul className="space-y-4">
                        {t('impact.points').map((point, i) => (
                            <motion.li
                                key={i}
                                variants={itemVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-green-50 transition-colors group"
                            >
                                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-green-600 shadow-sm group-hover:scale-110 transition-transform">
                                    {i === 0 ? <FaLeaf /> : i === 1 ? <FaGlobeAsia /> : <FaHandHoldingHeart />}
                                </div>
                                <span className="text-lg text-gray-800 font-medium">{point}</span>
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>

                {/* 2. Social & Economic Impact */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-primary-dark text-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
                >
                    {/* Background Pattern */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white font-bold text-sm mb-8 backdrop-blur-sm border border-white/10">
                            <FaUsers /> Socio-Economic
                        </div>

                        <h3 className="text-3xl font-bold mb-6 text-white">
                            {t('impact.social.title')}
                        </h3>

                        <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                            {t('impact.social.statement')}
                        </p>

                        <div className="grid gap-4">
                            {t('impact.social.points').map((point, i) => (
                                <div key={i} className="flex items-start gap-4">
                                    <div className="w-6 h-6 rounded-full bg-secondary flex-shrink-0 mt-1 flex items-center justify-center text-primary-dark text-xs font-bold">
                                        {i + 1}
                                    </div>
                                    <span className="text-lg text-white font-medium">{point}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </SectionWrapper>
    );
};

export default Impact;
