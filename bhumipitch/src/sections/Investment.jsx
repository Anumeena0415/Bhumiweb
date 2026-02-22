import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import Button from '../components/Button';
import Card from '../components/Card';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { FaLinkedin } from 'react-icons/fa';
import ContactForm from '../components/ContactForm';
import { useLanguage } from '../context/LanguageContext';

const Investment = () => {
    const { t } = useLanguage();

    return (
        <SectionWrapper id="investment" className="bg-bg-eco">
            <div className="grid lg:grid-cols-2 gap-12 bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
                {/* Investment Ask */}
                <div className="p-10 md:p-16 flex flex-col justify-center">
                    <h2 className="text-primary text-lg font-semibold tracking-wider uppercase mb-3">{t('investment.sectionTitle')}</h2>
                    <h3 className="text-4xl font-bold mb-6 text-primary-dark">{t('investment.mainTitle')}</h3>
                    <p className="text-gray-600 mb-8 text-lg">
                        {t('investment.desc')}
                    </p>

                    <div className="bg-green-50 border border-green-100 rounded-xl p-6 mb-8">
                        <h4 className="font-bold text-xl text-primary-dark mb-2">{t('investment.whyInvest.title')}</h4>
                        <ul className="space-y-2 text-gray-700">
                            <li className="flex items-center gap-2">
                                <span className="text-green-500">✔</span> {t('investment.whyInvest.points.0')}
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-green-500">✔</span> {t('investment.whyInvest.points.1')}
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="text-green-500">✔</span> {t('investment.whyInvest.points.2')}
                            </li>
                        </ul>
                    </div>

                    <div className="text-lg font-medium text-gray-800 italic">
                        "{t('investment.quote')}"
                    </div>
                </div>

                {/* Contact Form & Details */}
                <div id="contact" className="bg-white p-10 md:p-16 flex flex-col justify-center relative overflow-hidden border-l border-gray-100">
                    <div className="relative z-10">
                        <h3 className="text-3xl font-bold mb-2 text-primary-dark">{t('investment.connect.title')}</h3>
                        <p className="text-gray-500 mb-8">{t('investment.connect.desc')}</p>

                        <ContactForm />


                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Investment;
