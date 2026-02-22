import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { FaUserTie, FaLinkedin, FaTwitter, FaAward } from 'react-icons/fa';

const Team = () => {
    const { t } = useLanguage();

    return (
        <SectionWrapper id="team" className="bg-gray-50/50 backdrop-blur-sm">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-primary text-lg font-semibold tracking-wider uppercase mb-3 text-sm font-medium text-gray-500">
                    {t('team.sectionTitle')}
                </h2>
                <h3 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
                    {t('team.summary')}
                </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                {t('team.founders').map((founder, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 }}
                        className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative group overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                            <FaUserTie className="text-9xl text-primary" />
                        </div>

                        <div className="flex items-center gap-6 mb-8 relative z-10">
                            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-4xl text-gray-500 shadow-inner">
                                {founder.image ? <img src={founder.image} alt={founder.name} className="w-full h-full object-cover rounded-full" /> : <FaUserTie />}
                            </div>
                            <div>
                                <h4 className="text-2xl font-bold text-gray-900 mb-1">{founder.name}</h4>
                                <div className="text-primary font-medium text-lg mb-2">{founder.role}</div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-sm text-gray-600">
                                    <FaAward className="text-yellow-500" />
                                    <span>{founder.exp} Experience</span>
                                </div>
                            </div>
                        </div>

                        <ul className="space-y-4 relative z-10">
                            {founder.points.map((point, i) => (
                                <li key={i} className="flex items-start gap-3 text-gray-600">
                                    <span className="text-secondary mt-1.5 w-1.5 h-1.5 rounded-full bg-secondary block flex-shrink-0"></span>
                                    <span className="leading-relaxed">{point}</span>
                                </li>
                            ))}
                        </ul>

                        {/* Social Links (Placeholder) */}
                        <div className="mt-8 pt-6 border-t border-gray-100 flex gap-4 text-gray-400 relative z-10">
                            <a href="#" className="hover:text-blue-600 transition-colors"><FaLinkedin size={20} /></a>
                            <a href="#" className="hover:text-blue-400 transition-colors"><FaTwitter size={20} /></a>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default Team;
