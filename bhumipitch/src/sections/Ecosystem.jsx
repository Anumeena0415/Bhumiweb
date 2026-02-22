import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';
import { useLanguage } from '../context/LanguageContext';

const Ecosystem = () => {
    const { t } = useLanguage();
    const modules = [
        {
            title: t('ecosystem.modules.0.title'),
            items: t('ecosystem.modules.0.items'),
            color: "bg-green-100 text-green-700",
            border: "border-green-200"
        },
        {
            title: t('ecosystem.modules.1.title'),
            items: t('ecosystem.modules.1.items'),
            color: "bg-blue-100 text-blue-700",
            border: "border-blue-200"
        },
        {
            title: t('ecosystem.modules.2.title'),
            items: t('ecosystem.modules.2.items'),
            color: "bg-purple-100 text-purple-700",
            border: "border-purple-200"
        },
        {
            title: t('ecosystem.modules.3.title'),
            items: t('ecosystem.modules.3.items'),
            color: "bg-gray-100 text-gray-700",
            border: "border-gray-200"
        }
    ];

    return (
        <SectionWrapper id="ecosystem" className="bg-white/80 backdrop-blur-md">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-primary text-lg font-semibold tracking-wider uppercase mb-3">{t('ecosystem.sectionTitle')}</h2>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">{t('ecosystem.mainTitle')}</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {modules.map((mod, idx) => (
                    <Card key={idx} className={`border-t-4 ${mod.border} bg-white/95 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all border-x border-b border-gray-200`}>
                        <div className="flex items-center justify-between mb-6">
                            <h4 className="text-2xl font-extrabold text-gray-900">{mod.title}</h4>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${mod.color} ring-1 ring-inset ring-black/5`}>
                                Module 0{idx + 1}
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {mod.items.map((item, i) => (
                                <div key={i} className="flex items-center gap-2 bg-gray-50/80 p-3 rounded-lg border border-gray-200 shadow-sm">
                                    <div className="w-2 h-2 rounded-full bg-primary" />
                                    <span className="text-sm font-bold text-gray-800">{item}</span>
                                </div>
                            ))}
                        </div>
                    </Card>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Ecosystem;
