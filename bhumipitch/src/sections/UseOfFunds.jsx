import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { useLanguage } from '../context/LanguageContext';

const UseOfFunds = () => {
    const { t } = useLanguage();
    // Pie chart can be CSS based conic-gradient
    const slices = [
        { label: t('useOfFunds.slices.0.label'), value: 35, color: "#3F6B57" }, // Primary
        { label: t('useOfFunds.slices.1.label'), value: 25, color: "#547A68" }, // Primary Light
        { label: t('useOfFunds.slices.2.label'), value: 20, color: "#F59E0B" }, // Secondary
        { label: t('useOfFunds.slices.3.label'), value: 15, color: "#64748B" }, // Slate
        { label: t('useOfFunds.slices.4.label'), value: 5, color: "#94A3B8" } // Slate Light
    ];

    // Calculate conic gradient string
    let currentDeg = 0;
    const gradientParts = slices.map(slice => {
        const start = currentDeg;
        const end = currentDeg + (slice.value / 100) * 360;
        currentDeg = end;
        return `${slice.color} ${start}deg ${end}deg`;
    });
    const gradientString = `conic-gradient(${gradientParts.join(', ')})`;

    return (
        <SectionWrapper id="use-of-funds" className="bg-white/80 backdrop-blur-md">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-primary text-lg font-semibold tracking-wider uppercase mb-3">{t('useOfFunds.sectionTitle')}</h2>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">{t('useOfFunds.mainTitle')}</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="flex justify-center">
                    <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full shadow-xl animate-spin-slow"
                        style={{ background: gradientString }}>
                        <div className="absolute inset-4 bg-bg-eco rounded-full flex items-center justify-center">
                            <div className="text-center">
                                <span className="block text-4xl font-bold text-primary-dark">{t('useOfFunds.center.seed')}</span>
                                <span className="text-sm text-gray-500 uppercase tracking-widest">{t('useOfFunds.center.round')}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    {slices.map((slice, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 bg-white/90 backdrop-blur-md rounded-xl shadow-md border border-white/50 hover:scale-[1.02] transition-transform">
                            <div className="flex items-center gap-3">
                                <div className="w-4 h-4 rounded-full shadow-sm" style={{ backgroundColor: slice.color }} />
                                <span className="font-bold text-gray-800">{slice.label}</span>
                            </div>
                            <span className="font-extrabold text-lg text-primary-dark drop-shadow-sm">{slice.value}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
};

export default UseOfFunds;
