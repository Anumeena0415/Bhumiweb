import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { useLanguage } from '../context/LanguageContext';

const Vision = () => {
    const { t } = useLanguage();
    return (
        <SectionWrapper id="vision" className="bg-gradient-to-br from-primary-dark/90 to-primary/90 backdrop-blur-sm text-white text-center">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-secondary text-lg font-semibold tracking-wider uppercase mb-6">{t('vision.sectionTitle')}</h2>
                <h3 className="text-3xl md:text-5xl font-bold mb-8 leading-tight drop-shadow-xl">
                    "{t('vision.mainTitle')}"
                </h3>
                <div className="grid md:grid-cols-3 gap-8 mt-12 border-t border-white/10 pt-12">
                    <div>
                        <div className="text-4xl font-bold mb-2">10Mn+</div>
                        <div className="text-sm opacity-70 uppercase tracking-widest">{t('vision.stats.farmers')}</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold mb-2">1Gt</div>
                        <div className="text-sm opacity-70 uppercase tracking-widest">{t('vision.stats.co2')}</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold mb-2">$1Bn+</div>
                        <div className="text-sm opacity-70 uppercase tracking-widest">{t('vision.stats.finance')}</div>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Vision;
