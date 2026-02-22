import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';
import { HiGlobeAlt, HiUserGroup, HiServer, HiChip } from 'react-icons/hi';
import { useLanguage } from '../context/LanguageContext';

const CompetitiveAdvantage = () => {
    const { t } = useLanguage();
    // Icons mapping for the 4 specific cards
    const icons = [HiUserGroup, HiGlobeAlt, HiServer, HiChip];

    return (
        <SectionWrapper id="competitive-advantage" className="bg-primary text-white">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-white/80 text-lg font-semibold tracking-wider uppercase mb-3">{t('competitiveAdvantage.sectionTitle')}</h2>
                    <h3 className="text-3xl md:text-5xl font-bold mb-6">{t('competitiveAdvantage.mainTitle')}</h3>
                    <p className="text-white/80 text-lg mb-8 leading-relaxed">
                        {t('competitiveAdvantage.desc')}
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                    {t('competitiveAdvantage.cards').map((card, idx) => {
                        const Icon = icons[idx % icons.length];
                        return (
                            <div key={idx} className="bg-white text-primary-dark p-6 rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300">
                                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center text-2xl mb-4">
                                    <Icon />
                                </div>
                                <h4 className="font-bold text-lg mb-2">{card.title}</h4>
                                <p className="text-sm text-text-secondary">{card.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </SectionWrapper>
    );
};

export default CompetitiveAdvantage;
