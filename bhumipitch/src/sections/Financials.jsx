import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const Financials = () => {
    const { t } = useLanguage();
    // Updated data based on user request
    const data = [
        { year: t('financials.chart.years.0'), revenue: '1 Cr+', height: 'h-16', value: 1, label: '1 Cr+' },
        { year: t('financials.chart.years.1'), revenue: '3-5 Cr', height: 'h-32', value: 4, label: '3-5 Cr' }, // Averaging visual height
        { year: t('financials.chart.years.2'), revenue: '30 Cr+', height: 'h-64', value: 30, label: '30 Cr+' },
    ];

    const fundingAsk = {
        amount: "₹20 Lakhs",
        usage: [
            { label: t('financials.ask.usage.0.label'), percent: 40 },
            { label: t('financials.ask.usage.1.label'), percent: 30 },
            { label: t('financials.ask.usage.2.label'), percent: 30 }
        ]
    };

    return (
        <SectionWrapper id="financials" className="bg-gradient-to-b from-white/90 to-white/80 backdrop-blur-md">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-primary text-lg font-semibold tracking-wider uppercase mb-3"
                >
                    {t('financials.sectionTitle')}
                </motion.h2>
                <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl md:text-5xl font-bold mb-6 text-gray-900"
                >
                    {t('financials.mainTitle')}
                </motion.h3>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-text-secondary text-lg"
                >
                    {t('financials.subtitle')}
                </motion.p>
            </div>

            {/* Growth Chart */}
            <div className="flex items-end justify-center gap-8 md:gap-20 pt-10 pb-16 min-h-[450px]">
                {data.map((item, index) => (
                    <div key={index} className="flex flex-col items-center gap-4 group relative">
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            whileInView={{ height: item.value * 10 + 60, opacity: 1 }} // Adjusted scaling
                            transition={{ duration: 1, delay: index * 0.2, type: "spring" }}
                            className="w-24 md:w-36 bg-gradient-to-t from-primary/80 to-primary rounded-t-2xl relative group-hover:from-primary group-hover:to-primary-light transition-all duration-300 shadow-lg group-hover:shadow-primary/30"
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1 + (index * 0.2) }}
                                className="absolute -top-12 left-1/2 -translate-x-1/2 font-bold text-2xl md:text-3xl text-primary-dark whitespace-nowrap"
                            >
                                ₹{item.revenue}
                            </motion.div>
                        </motion.div>
                        <div className="font-bold text-gray-600 text-xl border-t-2 pt-4 w-full text-center border-gray-200 group-hover:border-primary/50 transition-colors">
                            {item.year}
                        </div>
                    </div>
                ))}
            </div>

            {/* Break-even & Funding Section */}
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-12">
                {/* Break-even Card */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white/95 backdrop-blur-md rounded-2xl p-8 shadow-2xl border-2 border-white/50 flex flex-col justify-center items-center text-center hover:scale-[1.02] transition-transform duration-300"
                >
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 text-3xl shadow-inner">
                        🚀
                    </div>
                    <h4 className="text-xl font-extrabold text-gray-900 mb-2">{t('financials.breakeven.title')}</h4>
                    <p className="text-green-700 font-extrabold text-lg">{t('financials.breakeven.desc')}</p>
                </motion.div>

                {/* Funding Ask Card */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-8 shadow-xl text-white relative overflow-hidden group"
                >
                    <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                        <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.15-1.46-3.27-3.4h1.96c.1 1.05 1.18 1.91 2.53 1.91 1.29 0 2.13-.81 2.13-1.88 0-1.09-.86-1.72-2.9-2.18-2.66-.6-3.58-2.1-3.58-3.79 0-1.75 1.4-3.06 3.13-3.41V3.5h2.67v1.9c1.65.34 2.92 1.43 3.1 3.23h-1.99c-.11-.91-.98-1.56-2.22-1.56-1.12 0-1.86.67-1.86 1.49 0 1.05.81 1.57 2.66 2.03 2.76.69 3.82 2.15 3.82 4.02 0 1.83-1.3 3.32-3.13 3.44z" /></svg>
                    </div>

                    <h4 className="text-xl font-bold opacity-100 mb-1 text-white drop-shadow-md">{t('financials.ask.title')}</h4>
                    <div className="text-5xl font-bold mb-6 tracking-tight">{fundingAsk.amount}</div>

                    <div className="space-y-3">
                        <div className="text-sm font-medium opacity-80 mb-2 uppercase tracking-wider">{t('financials.ask.allocation')}</div>
                        {fundingAsk.usage.map((item, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <div className="w-full bg-black/20 rounded-full h-2 overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${item.percent}%` }}
                                        transition={{ delay: 0.8 + (i * 0.1), duration: 1 }}
                                        className="h-full bg-white/90"
                                    />
                                </div>
                                <div className="text-sm whitespace-nowrap min-w-[24px]">{item.percent}%</div>
                                <div className="text-sm opacity-90 truncate flex-1">{item.label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

        </SectionWrapper>
    );
};

export default Financials;
