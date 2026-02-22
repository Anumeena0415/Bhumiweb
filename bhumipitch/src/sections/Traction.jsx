import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaLayerGroup, FaSearch, FaClipboardCheck } from 'react-icons/fa';

const Traction = () => {
    const { t } = useLanguage();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    const progressIcons = [FaSearch, FaLayerGroup, FaClipboardCheck, FaCheckCircle];

    return (
        <SectionWrapper id="traction" className="bg-primary-dark/90 backdrop-blur-lg text-white relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] opacity-30 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[80px] opacity-20 pointer-events-none" />


            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="relative z-10 max-w-5xl mx-auto"
            >
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.h2 variants={itemVariants} className="text-secondary text-lg font-semibold tracking-wider uppercase mb-3">
                        {t('traction.sectionTitle')}
                    </motion.h2>
                    <motion.h3 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-6 text-white drop-shadow-xl bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                        {t('traction.mainTitle')}
                    </motion.h3>
                    <motion.p variants={itemVariants} className="text-white/80 text-xl mb-10 leading-relaxed font-light max-w-3xl mx-auto">
                        {t('traction.desc')}
                    </motion.p>
                </div>

                {/* Key Progress Grid */}
                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    {t('traction.milestones').map((milestone, idx) => {
                        const Icon = progressIcons[idx % progressIcons.length];
                        return (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                className="flex items-start gap-5 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-lg group"
                            >
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white flex items-center justify-center text-2xl shadow-lg ring-2 ring-primary/30 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                                    <Icon />
                                </div>
                                <div>
                                    <h4 className="font-bold text-xl text-white group-hover:text-secondary transition-colors mb-2">{milestone.title}</h4>
                                    <p className="text-white/70 text-base leading-relaxed">{milestone.desc}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom Highlight */}
                <motion.div
                    variants={itemVariants}
                    className="bg-gradient-to-r from-secondary/20 to-primary/20 border border-white/20 rounded-2xl p-8 text-center backdrop-blur-md"
                >
                    <p className="text-2xl font-light text-white italic">
                        "{t('traction.roadmap.3.desc')}"
                    </p>
                </motion.div>
            </motion.div>
        </SectionWrapper>
    );
};

export default Traction;
