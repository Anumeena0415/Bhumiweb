import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import Card from '../components/Card';
import { HiExclamation, HiCurrencyRupee, HiGlobeAlt, HiShieldCheck } from 'react-icons/hi';
import { useLanguage } from '../context/LanguageContext';

const Problem = () => {
    const { t } = useLanguage();
    const problems = [

        {
            icon: HiCurrencyRupee,
            color: "text-red-500",
            bg: "bg-red-50",
            title: t('problem.cards.zeroValue.title'),
            description: t('problem.cards.zeroValue.desc')
        },
        {
            icon: HiGlobeAlt,
            color: "text-orange-500",
            bg: "bg-orange-50",
            title: t('problem.cards.inaccessible.title'),
            description: t('problem.cards.inaccessible.desc')
        },
        {
            icon: HiExclamation,
            color: "text-yellow-500",
            bg: "bg-yellow-50",
            title: t('problem.cards.verification.title'),
            description: t('problem.cards.verification.desc')
        },
        {
            icon: HiShieldCheck,
            color: "text-blue-500",
            bg: "bg-blue-50",
            title: t('problem.cards.trust.title'),
            description: t('problem.cards.trust.desc')
        }
    ];

    return (
        <SectionWrapper id="problem" className="relative overflow-hidden">
            <div className="relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 bg-white/60 backdrop-blur-md rounded-3xl p-8 shadow-sm border border-white/40 hover:border-primary/50 hover:shadow-primary/20 hover:shadow-xl transition-all duration-500">
                    <h2 className="text-primary text-lg font-semibold tracking-wider uppercase mb-3">{t('problem.sectionTitle')}</h2>
                    <h3 className="text-3xl md:text-4xl font-bold mb-6">{t('problem.mainTitle')}</h3>
                    <p className="text-text-secondary text-lg">
                        {t('problem.subtitle')}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {problems.map((prob, index) => (
                        <Card
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="h-full border-t-4 border-t-transparent hover:border-t-primary hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 bg-white/90 backdrop-blur-md"
                        >
                            <div className={`w-14 h-14 rounded-xl ${prob.bg} ${prob.color} flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform`}>
                                <prob.icon />
                            </div>
                            <h4 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-primary transition-colors">{prob.title}</h4>
                            <p className="text-text-secondary leading-relaxed text-sm">
                                {prob.description}
                            </p>
                        </Card>
                    ))}
                </div>

            </div>
        </SectionWrapper>
    );
};

export default Problem;
