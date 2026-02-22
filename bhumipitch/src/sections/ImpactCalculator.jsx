import React, { useState } from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { FaCalculator, FaLeaf, FaMoneyBillWave } from 'react-icons/fa';

const ImpactCalculator = () => {
    const { t, language } = useLanguage();
    const [landSize, setLandSize] = useState(10); // Default 10 acres

    // Simple estimation logic
    // Assumption: 1 Acre = ~2 Carbon Credits per year (conservative)
    // Assumption: 1 Credit = ~$10 (₹800) (conservative market rate)
    // Updated calculation based on 20k/acre target
    const earningsPerAcre = 20000;
    const creditsPerAcre = 10; // Implies ₹2000/credit value

    const totalCredits = Math.round(landSize * creditsPerAcre);
    const totalEarnings = landSize * earningsPerAcre;

    // Format currency based on locale
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat(language === 'en' ? 'en-IN' : 'hi-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    };

    return (
        <SectionWrapper id="impact-calculator" className="relative overflow-hidden bg-bg-eco/50">
            <div className="relative z-10 max-w-4xl mx-auto">
                <div className="text-center mb-12 bg-white/60 backdrop-blur-md rounded-3xl p-6 shadow-sm border border-white/40 hover:border-primary/50 hover:shadow-primary/20 hover:shadow-xl transition-all duration-500">
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 text-2xl"
                    >
                        <FaCalculator />
                    </motion.div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('impactCalculator.title')}</h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        {t('impactCalculator.subtitle')}
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-green-100"
                >
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Input Section */}
                        <div>
                            <label className="block text-lg font-bold text-gray-800 mb-4">
                                {t('impactCalculator.landSize')}
                            </label>
                            <div className="relative pt-6 pb-2">
                                <input
                                    type="range"
                                    min="1"
                                    max="500"
                                    value={landSize}
                                    onChange={(e) => setLandSize(parseInt(e.target.value))}
                                    className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary hover:accent-primary-dark transition-colors"
                                />
                                <div className="mt-4 flex justify-between items-center">
                                    <span className="text-sm text-gray-500">1 Acre</span>
                                    <div className="bg-primary text-white font-bold px-4 py-2 rounded-lg text-xl min-w-[100px] text-center">
                                        {landSize} {language === 'hi' ? 'एकड़' : 'Acres'}
                                    </div>
                                    <span className="text-sm text-gray-500">500 Acres</span>
                                </div>
                            </div>
                            <p className="text-sm text-gray-500 mt-6 italic">
                                {t('impactCalculator.disclaimer')}
                            </p>
                        </div>

                        {/* Output Section */}
                        <div className="bg-green-50 rounded-2xl p-6 md:p-8 space-y-6">
                            {/* Earnings */}
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-white text-green-600 rounded-full shadow-sm text-xl mt-1">
                                    <FaMoneyBillWave />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">
                                        {t('impactCalculator.earnings')}
                                    </p>
                                    <div className="text-3xl md:text-4xl font-extrabold text-gray-900">
                                        {formatCurrency(totalEarnings)}
                                        <span className="text-lg font-medium text-gray-500"> / {language === 'hi' ? 'वर्ष' : 'year'}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="w-full h-px bg-green-200/50"></div>

                            {/* Credits */}
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-white text-primary rounded-full shadow-sm text-xl mt-1">
                                    <FaLeaf />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">
                                        {t('impactCalculator.credits')}
                                    </p>
                                    <div className="text-3xl font-bold text-gray-800">
                                        {totalCredits.toLocaleString()} <span className="text-base font-normal">Credits</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </SectionWrapper>
    );
};

export default ImpactCalculator;
