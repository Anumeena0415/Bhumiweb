import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';
import { HiCurrencyRupee, HiLightBulb, HiTrendingUp } from 'react-icons/hi';
import { useLanguage } from '../context/LanguageContext';

const Funding = () => {
    const { t } = useLanguage();

    return (
        <SectionWrapper id="funding" className="bg-white">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-primary text-lg font-semibold tracking-wider uppercase mb-3">{t('funding.sectionTitle')}</h2>
                    <h3 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">{t('funding.mainTitle')}</h3>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        {t('funding.desc')}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-center">
                    {/* The Ask */}
                    <Card className="bg-primary-dark text-white border-none p-8 md:p-10 relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-3xl text-green-400">
                                <HiCurrencyRupee />
                            </div>
                            <h4 className="text-lg font-medium text-white/80 mb-2 uppercase tracking-wide">{t('funding.ask.label')}</h4>
                            <div className="text-5xl font-bold mb-6">{t('funding.ask.amount')}</div>
                            <p className="text-white/70 text-lg leading-relaxed mb-8">
                                {t('funding.ask.desc')}
                            </p>

                            <div className="inline-block px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-sm font-semibold tracking-wider">
                                {t('funding.ask.round')}
                            </div>
                        </div>

                        {/* Decorative background */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl -mr-16 -mt-16 z-0" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -ml-16 -mb-16 z-0" />
                    </Card>

                    {/* Use of Funds */}
                    <Card className="p-8 md:p-10 bg-gray-50 border border-gray-100 h-full">
                        <h4 className="text-xl font-bold text-gray-900 mb-6 uppercase tracking-wide flex items-center gap-2">
                            <span className="w-2 h-8 bg-primary rounded-full"></span>
                            {t('funding.funds') ? 'Use of Funds' : 'Allocation'}
                        </h4>

                        <div className="space-y-6">
                            {t('funding.funds').map((fund, idx) => (
                                <div key={idx}>
                                    <div className="flex justify-between items-end mb-2">
                                        <span className="font-bold text-gray-700">{fund.label}</span>
                                        <span className="font-bold text-primary">{fund.percent}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${fund.color || 'bg-primary'}`}
                                            style={{ width: `${fund.percent}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 pt-6 border-t border-gray-200 text-sm text-gray-500 italic">
                            {t('funding.ask.desc')}
                        </div>
                    </Card>
                </div>
                {/* Targets Section */}
                <div className="mt-20">
                    <h3 className="text-2xl font-bold text-center mb-10 text-gray-900">{t('funding.targetsTitle')}</h3>
                    <div className="relative grid md:grid-cols-3 gap-8">
                        {/* Connecting Line for Desktop */}
                        <div className="hidden md:block absolute top-[2.5rem] left-0 right-0 h-1 bg-gradient-to-r from-gray-200 via-primary/30 to-gray-200 -z-10 transform -translate-y-1/2"></div>

                        {t('funding.targets') && t('funding.targets').map((target, index) => (
                            <div key={index} className="relative group">
                                <Card className="p-6 bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center h-full z-10 relative">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white flex items-center justify-center mx-auto mb-6 text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300 ring-4 ring-white">
                                        {index + 1}
                                    </div>
                                    <h4 className="text-xl font-bold text-gray-900 mb-3">{target.title}</h4>
                                    <p className="text-gray-600 leading-relaxed">{target.desc}</p>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Funding;
