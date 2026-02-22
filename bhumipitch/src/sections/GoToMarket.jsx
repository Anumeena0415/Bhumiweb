import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const GoToMarket = () => {
    const { t } = useLanguage();
    const strategies = [
        {
            phase: t('gtm.phases.0.label'),
            title: t('gtm.phases.0.title'),
            desc: t('gtm.phases.0.desc'),
            time: t('gtm.phases.0.time')
        },
        {
            phase: t('gtm.phases.1.label'),
            title: t('gtm.phases.1.title'),
            desc: t('gtm.phases.1.desc'),
            time: t('gtm.phases.1.time')
        },
        {
            phase: t('gtm.phases.2.label'),
            title: t('gtm.phases.2.title'),
            desc: t('gtm.phases.2.desc'),
            time: t('gtm.phases.2.time')
        }
    ];

    return (
        <SectionWrapper id="gtm" className="bg-bg-eco">
            <div className="tecenter max-w-3xl mx-auto mb-16 text-center">
                <h2 className="text-secondary text-lg font-semibold tracking-wider uppercase mb-3">{t('gtm.sectionTitle')}</h2>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">{t('gtm.mainTitle')}</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {strategies.map((strat, idx) => (
                    <motion.div
                        key={idx}
                        whileHover={{ y: -5 }}
                        className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary" />
                        <span className="inline-block py-1 px-3 rounded-full bg-gray-100 text-gray-500 text-xs font-bold uppercase mb-4">
                            {strat.time}
                        </span>
                        <h4 className="text-xl font-bold text-primary-dark mb-2">{strat.title}</h4>
                        <p className="text-gray-600 mb-4 h-12">{strat.desc}</p>
                        <div className="text-sm font-semibold text-primary uppercase tracking-wide opacity-80">
                            {strat.phase}
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default GoToMarket;
