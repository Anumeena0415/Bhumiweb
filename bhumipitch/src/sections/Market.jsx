import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';
import { HiChartBar, HiGlobeAlt, HiTrendingUp } from 'react-icons/hi';
import { useLanguage } from '../context/LanguageContext';

const Market = () => {
    const { t } = useLanguage();

    return (
        <SectionWrapper id="market" className="bg-white/80 backdrop-blur-md">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-primary text-lg font-semibold tracking-wider uppercase mb-3">{t('market.sectionTitle')}</h2>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">{t('market.mainTitle')}</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
                <Card className="text-center bg-green-50/90 backdrop-blur-sm border-2 border-green-200 shadow-xl hover:shadow-2xl transition-all">
                    <div className="text-5xl font-extrabold text-primary mb-2 drop-shadow-sm">{t('market.stats.land.val')}</div>
                    <p className="text-base font-bold uppercase tracking-wide text-green-800 mb-4">{t('market.stats.land.label')}</p>
                    <p className="text-gray-800 font-medium">{t('market.stats.land.desc')}</p>
                </Card>
                <Card className="text-center bg-blue-50/90 backdrop-blur-sm border-2 border-blue-200 shadow-xl hover:shadow-2xl transition-all">
                    <div className="text-5xl font-extrabold text-secondary mb-2 drop-shadow-sm">{t('market.stats.size.val')}</div>
                    <p className="text-base font-bold uppercase tracking-wide text-secondary-dark mb-4">{t('market.stats.size.label')}</p>
                    <p className="text-gray-800 font-medium">{t('market.stats.size.desc')}</p>
                </Card>
                <Card className="text-center bg-purple-50/90 backdrop-blur-sm border-2 border-purple-200 shadow-xl hover:shadow-2xl transition-all">
                    <div className="text-5xl font-extrabold text-purple-700 mb-2 drop-shadow-sm">{t('market.stats.goal.val')}</div>
                    <p className="text-base font-bold uppercase tracking-wide text-purple-800 mb-4">{t('market.stats.goal.label')}</p>
                    <p className="text-gray-800 font-medium">{t('market.stats.goal.desc')}</p>
                </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center bg-white/90 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-white/40 shadow-xl">
                <div>
                    <h4 className="text-2xl font-bold mb-4">{t('market.esg.title')}</h4>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                        {t('market.esg.desc')}
                    </p>
                    <ul className="space-y-3 mb-6">
                        {t('market.esg.points').map((point, index) => (
                            <li key={index} className="flex items-center gap-3">
                                <HiTrendingUp className="text-green-500 text-xl flex-shrink-0" />
                                <span className="font-medium">{point}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="text-primary font-semibold italic">{t('market.esg.summary')}</p>
                </div>
                <div className="relative h-64 bg-white rounded-xl shadow-lg border border-gray-100 flex items-end p-6 gap-4">
                    {/* Mock Chart */}
                    <div className="w-1/4 h-[40%] bg-primary/20 rounded-t-lg mx-auto relative group">
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold opacity-0 group-hover:opacity-100 transition">2023</div>
                    </div>
                    <div className="w-1/4 h-[60%] bg-primary/40 rounded-t-lg mx-auto relative group">
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold opacity-0 group-hover:opacity-100 transition">2025</div>
                    </div>
                    <div className="w-1/4 h-[80%] bg-primary/70 rounded-t-lg mx-auto relative group">
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold opacity-0 group-hover:opacity-100 transition">2027</div>
                    </div>
                    <div className="w-1/4 h-[100%] bg-primary rounded-t-lg mx-auto relative group">
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold opacity-0 group-hover:opacity-100 transition">2030</div>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Market;
