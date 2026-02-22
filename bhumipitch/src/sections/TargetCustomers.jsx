import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { useLanguage } from '../context/LanguageContext';

const TargetCustomers = () => {
    const { t } = useLanguage();

    return (
        <SectionWrapper id="target-customers" className="bg-white/80 backdrop-blur-md">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-primary text-lg font-semibold tracking-wider uppercase mb-3">{t('targetCustomers.sectionTitle')}</h2>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">{t('targetCustomers.mainTitle')}</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Supply Side */}
                {/* Farmers Card */}
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-8 border-l-8 border-green-600 shadow-2xl relative overflow-hidden group hover:scale-[1.01] transition-transform">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <span className="text-9xl">🌾</span>
                    </div>
                    <h4 className="text-2xl font-extrabold text-gray-900 mb-4 flex items-center gap-3">
                        <span className="bg-green-100 text-green-700 p-2 rounded-lg text-xl">👨‍🌾</span>
                        {t('targetCustomers.supply.title')}
                    </h4>
                    <ul className="space-y-4 relative z-10">
                        <li className="flex items-start gap-4">
                            <span className="w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold flex-shrink-0 shadow-sm">1</span>
                            <div>
                                <p className="font-bold text-gray-900">{t('targetCustomers.supply.points.0.title')}</p>
                                <p className="text-sm text-gray-700 font-medium">{t('targetCustomers.supply.points.0.desc')}</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                            <span className="w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold flex-shrink-0 shadow-sm">2</span>
                            <div>
                                <p className="font-bold text-gray-900">{t('targetCustomers.supply.points.1.title')}</p>
                                <p className="text-sm text-gray-700 font-medium">{t('targetCustomers.supply.points.1.desc')}</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                            <span className="w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold flex-shrink-0 shadow-sm">3</span>
                            <div>
                                <p className="font-bold text-gray-900">{t('targetCustomers.supply.points.2.title')}</p>
                                <p className="text-sm text-gray-700 font-medium">{t('targetCustomers.supply.points.2.desc')}</p>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* Demand Side */}
                {/* Buyers Card */}
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-8 border-l-8 border-blue-600 shadow-2xl relative overflow-hidden group hover:scale-[1.01] transition-transform">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <span className="text-9xl">🏭</span>
                    </div>
                    <h4 className="text-2xl font-extrabold text-gray-900 mb-4 flex items-center gap-3">
                        <span className="bg-blue-100 text-blue-700 p-2 rounded-lg text-xl">🏭</span>
                        {t('targetCustomers.demand.title')}
                    </h4>
                    <ul className="space-y-4 relative z-10">
                        <li className="flex items-start gap-4">
                            <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold flex-shrink-0 shadow-sm">1</span>
                            <div>
                                <p className="font-bold text-gray-900">{t('targetCustomers.demand.points.0.title')}</p>
                                <p className="text-sm text-gray-700 font-medium">{t('targetCustomers.demand.points.0.desc')}</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                            <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold flex-shrink-0 shadow-sm">2</span>
                            <div>
                                <p className="font-bold text-gray-900">{t('targetCustomers.demand.points.1.title')}</p>
                                <p className="text-sm text-gray-700 font-medium">{t('targetCustomers.demand.points.1.desc')}</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                            <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold flex-shrink-0 shadow-sm">3</span>
                            <div>
                                <p className="font-bold text-gray-900">{t('targetCustomers.demand.points.2.title')}</p>
                                <p className="text-sm text-gray-700 font-medium">{t('targetCustomers.demand.points.2.desc')}</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default TargetCustomers;
