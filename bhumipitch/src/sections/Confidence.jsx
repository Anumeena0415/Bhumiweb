import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { FaCheckCircle } from 'react-icons/fa';

const Confidence = () => {
    const { t } = useLanguage();

    return (
        <SectionWrapper id="confidence" className="bg-gradient-to-br from-primary/5 to-secondary/5">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-primary text-lg font-semibold tracking-wider uppercase mb-3">
                    {t('confidence.sectionTitle')}
                </h2>
                <h3 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                    {t('confidence.mainTitle')}
                </h3>
            </div>

            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-blue-50 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                    <ul className="grid md:grid-cols-2 gap-6 relative z-10">
                        {t('confidence.factors').map((factor, i) => (
                            <motion.li
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                            >
                                <FaCheckCircle className="text-green-500 text-xl mt-1 flex-shrink-0" />
                                <span className="text-lg text-gray-700 font-medium leading-snug">{factor}</span>
                            </motion.li>
                        ))}
                    </ul>

                    <div className="mt-12 text-center border-t border-gray-100 pt-8">
                        <p className="text-xl text-primary-dark font-semibold italic">
                            "{t('confidence.summary')}"
                        </p>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Confidence;
