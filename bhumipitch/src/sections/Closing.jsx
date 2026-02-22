import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { FaLeaf } from 'react-icons/fa';

const Closing = () => {
    const { t } = useLanguage();

    return (
        <SectionWrapper id="closing" className="bg-gradient-to-br from-primary-dark via-primary to-primary-dark text-white relative overflow-hidden h-screen flex items-center justify-center">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-20%] right-[-20%] w-[800px] h-[800px] bg-secondary/20 rounded-full blur-[150px] opacity-40 animate-pulse"></div>
                <div className="absolute bottom-[-20%] left-[-20%] w-[800px] h-[800px] bg-secondary/20 rounded-full blur-[150px] opacity-40 animate-pulse delay-1000"></div>
            </div>

            <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-8 inline-block"
                >
                    <div className="w-24 h-24 mx-auto bg-white/10 rounded-full flex items-center justify-center text-5xl mb-6 backdrop-blur-md border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                        <FaLeaf className="text-secondary drop-shadow-[0_0_10px_rgba(255,165,0,0.8)]" />
                    </div>
                </motion.div>

                <motion.h2
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-4xl md:text-6xl font-bold mb-6 leading-tight drop-shadow-lg"
                >
                    {t('closing.mainTitle')}
                </motion.h2>

                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-xl md:text-2xl text-white/90 mb-12 font-light max-w-3xl mx-auto"
                >
                    {t('closing.subTitle')}
                </motion.p>

                <div className="grid md:grid-cols-3 gap-6 mb-16">
                    {t('closing.points').map((point, index) => (
                        <motion.div
                            key={index}
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.7 + (index * 0.1) }}
                            className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-xl hover:bg-white/20 transition-colors"
                        >
                            <span className="text-lg font-medium">{point}</span>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="max-w-3xl mx-auto border-t border-white/20 pt-8"
                >
                    <p className="text-2xl font-serif text-secondary italic">
                        "{t('closing.finalStatement')}"
                    </p>
                </motion.div>
            </div>
        </SectionWrapper>
    );
};

export default Closing;
