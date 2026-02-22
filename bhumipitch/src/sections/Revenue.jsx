import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';
import { useLanguage } from '../context/LanguageContext';

const Revenue = () => {
    const { t } = useLanguage();
    const streams = [
        {
            title: t('revenue.stream1.title'),
            price: t('revenue.stream1.price'),
            unit: t('revenue.stream1.unit'),
            detail: t('revenue.stream1.detail')
        },
        {
            title: t('revenue.stream2.title'),
            price: t('revenue.stream2.price'),
            unit: t('revenue.stream2.unit'),
            detail: t('revenue.stream2.detail')
        },
        {
            title: t('revenue.stream3.title'),
            price: t('revenue.stream3.price'),
            unit: t('revenue.stream3.unit'),
            detail: t('revenue.stream3.detail')
        },
        {
            title: t('revenue.stream4.title'),
            price: t('revenue.stream4.price'),
            unit: t('revenue.stream4.unit'),
            detail: t('revenue.stream4.detail')
        }
    ];

    return (
        <SectionWrapper id="revenue" className="bg-primary/10 backdrop-blur-sm">
            <div className="text-center max-w-3xl mx-auto mb-12">
                <h2 className="text-primary text-lg font-semibold tracking-wider uppercase mb-3">{t('revenue.sectionTitle')}</h2>
                <h3 className="text-3xl md:text-4xl font-extrabold mb-6 text-primary-dark drop-shadow-sm">{t('revenue.mainTitle')}</h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {streams.map((stream, idx) => (
                    <Card key={idx} className="text-center hover:-translate-y-2 transition-transform duration-300 border border-white/50 bg-white/90 backdrop-blur-md shadow-xl">
                        <h4 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-wide border-b border-gray-100 pb-2">{stream.title}</h4>
                        <div className="flex items-baseline justify-center gap-1 mb-2">
                            <span className="text-2xl font-extrabold text-primary-dark drop-shadow-sm">{stream.price}</span>
                            <span className="text-sm font-bold text-gray-600">{stream.unit}</span>
                        </div>
                        <p className="text-sm text-gray-700 font-medium mt-4">
                            {stream.detail}
                        </p>
                    </Card>
                ))}
            </div>

            <div className="mt-12 text-center">
                <p className="text-lg text-primary-dark font-medium italic opacity-80 backdrop-blur-sm inline-block px-6 py-2 rounded-full bg-white/30 border border-white/40">
                    {t('revenue.partnership')}
                </p>
            </div>
        </SectionWrapper>
    );
};

export default Revenue;
