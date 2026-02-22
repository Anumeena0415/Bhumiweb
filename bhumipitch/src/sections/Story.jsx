import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import { FaLeaf, FaHandsHelping, FaGlobeAsia, FaSeedling, FaUsers, FaChartLine, FaShieldAlt, FaCheck } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const Story = () => {
    const { t } = useLanguage();

    // Helper to safely map text if it's an array or string
    const renderText = (textData, isMission = false) => {
        if (Array.isArray(textData)) {
            return (
                <ul className="space-y-4 mt-6">
                    {textData.map((item, i) => (
                        <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-start gap-4 text-gray-700 hover:text-gray-900 transition-colors group"
                        >
                            <span className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${isMission ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'} group-hover:scale-110 transition-transform`}>
                                <FaCheck size={12} />
                            </span>
                            <span className="leading-relaxed font-medium text-lg">{item}</span>
                        </motion.li>
                    ))}
                </ul>
            );
        }
        return <p className="text-lg text-gray-700 leading-relaxed font-medium">{textData}</p>;
    };

    return (
        <SectionWrapper id="story" className="">
            <div className="max-w-7xl mx-auto py-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-[2rem] p-8 md:p-14 shadow-2xl border border-gray-100"
                >

                    {/* Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-4 opacity-80">{t('story.whoWeAre')}</h2>
                        <h3 className="text-4xl md:text-6xl font-display font-extrabold text-gray-900 mb-6">{t('story.title')}</h3>
                        <div className="h-1.5 bg-gradient-to-r from-primary/40 to-primary mx-auto rounded-full w-24" />
                    </div>

                    {/* 1. Vision & Mission Grid */}
                    <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-20">
                        {/* Vision */}
                        <div className="text-center md:text-left bg-gradient-to-br from-green-50 to-white p-10 rounded-[2rem] border border-green-100 shadow-lg hover:shadow-xl transition-shadow duration-300">
                            <div className="flex items-center justify-center md:justify-start gap-5 mb-8">
                                <div className="w-14 h-14 bg-green-500 text-white rounded-2xl rotate-3 flex items-center justify-center text-2xl shadow-green-200 shadow-xl"><FaGlobeAsia /></div>
                                <h3 className="text-3xl font-bold text-gray-900">{t('story.visionTitle')}</h3>
                            </div>
                            {renderText(t('story.visionText'), false)}
                            {t('story.visionSubtext') && (
                                <div className="mt-8 pt-6 border-t border-green-100">
                                    <p className="text-gray-600 italic font-medium flex gap-3">
                                        <span className="text-green-400 text-4xl leading-none">"</span>
                                        {t('story.visionSubtext')}
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Mission */}
                        <div className="text-center md:text-left bg-gradient-to-br from-blue-50 to-white p-10 rounded-[2rem] border border-blue-100 shadow-lg hover:shadow-xl transition-shadow duration-300">
                            <div className="flex items-center justify-center md:justify-start gap-5 mb-8">
                                <div className="w-14 h-14 bg-blue-500 text-white rounded-2xl -rotate-3 flex items-center justify-center text-2xl shadow-blue-200 shadow-xl"><FaHandsHelping /></div>
                                <h3 className="text-3xl font-bold text-gray-900">{t('story.missionTitle')}</h3>
                            </div>
                            {renderText(t('story.missionText'), true)}
                        </div>
                    </div>

                    {/* 2. Origin & Founder Story */}
                    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                        {/* Why This Idea Was Born */}
                        <div className="bg-white rounded-[2rem] p-10 shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                <FaSeedling className="text-9xl text-primary" />
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-4">
                                    <span className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center text-xl"><FaSeedling /></span>
                                    {t('story.originTitle')}
                                </h3>
                                <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
                                    {Array.isArray(t('story.originText'))
                                        ? t('story.originText').map((p, i) => <p key={i}>{p}</p>)
                                        : <p>{t('story.originText')}</p>
                                    }
                                </div>
                            </div>
                        </div>

                        {/* Founder Story */}
                        <div className="bg-white rounded-[2rem] p-10 shadow-xl border border-gray-100 hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                <FaUsers className="text-9xl text-blue-600" />
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-4">
                                    <span className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-xl"><FaUsers /></span>
                                    {t('story.founderStoryTitle')}
                                </h3>
                                <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
                                    {Array.isArray(t('story.founderStoryText'))
                                        ? t('story.founderStoryText').map((p, i) => <p key={i}>{p}</p>)
                                        : <p>{t('story.founderStoryText')}</p>
                                    }
                                </div>
                            </div>
                        </div>
                    </div>

                </motion.div>
            </div>
        </SectionWrapper >
    );
};

export default Story;
