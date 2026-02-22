import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import { HiMenu, HiX, HiTranslate } from 'react-icons/hi';
import Button from './Button';
import { useLanguage } from '../context/LanguageContext';

import logo from '../assets/LOGO.png';

import bgVideo from '../assets/bg.mp4';

const Layout = ({ children }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { language, toggleLanguage, t } = useLanguage();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: t('nav.calculator'), href: '#impact-calculator' },
        { name: t('nav.vision'), href: '#story' },
        { name: t('nav.team'), href: '#team' },
        { name: t('nav.problem'), href: '#problem' },
        { name: t('nav.solution'), href: '#solution' },
        { name: t('nav.howItWorks'), href: '#how-it-works' },
        { name: t('nav.tokenomics'), href: '#tokenomics' },
        { name: t('nav.traction'), href: '#traction' },
        { name: t('nav.funding'), href: '#funding' },
        { name: t('nav.market'), href: '#market' },
    ];

    return (
        <div className="min-h-screen bg-bg-eco font-sans flex flex-col relative">
            {/* Global Background Video */}
            <div className="fixed inset-0 z-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                >
                    <source src={bgVideo} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-white/30" /> {/* Global Overlay */}
            </div>

            {/* Navbar */}
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                    isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
                )}
            >
                <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {/* Logo */}
                        <img src={logo} alt="BhumiCred Logo" className="w-10 h-10 object-contain" />
                        <span className={cn("text-xl font-display font-bold tracking-tight", isScrolled ? "text-primary-dark" : "text-primary-dark")}>
                            BhumiCred
                        </span>
                    </div>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-6">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-text-secondary hover:text-primary transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}

                        {/* Language Toggle */}
                        <button
                            onClick={toggleLanguage}
                            className="flex items-center gap-1 text-sm font-medium text-primary border border-primary/20 px-3 py-1.5 rounded-full hover:bg-primary/5 transition-colors"
                        >
                            <HiTranslate className="text-lg" />
                            {language === 'en' ? 'English' : 'हिंदी'}
                        </button>

                        <Button variant="primary" size="sm" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                            {t('nav.contact')}
                        </Button>
                    </nav>

                    {/* Mobile Menu Toggle */}
                    <div className="flex items-center gap-4 md:hidden">
                        <button
                            onClick={toggleLanguage}
                            className="text-primary font-bold text-sm border border-primary/20 px-2 py-1 rounded"
                        >
                            {language === 'en' ? 'EN' : 'HI'}
                        </button>
                        <button
                            className="text-text-primary text-2xl"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <HiX /> : <HiMenu />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-white border-t border-gray-100 overflow-hidden shadow-lg"
                        >
                            <nav className="flex flex-col p-4 gap-4">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        className="text-base font-medium text-text-secondary hover:text-primary py-2 border-b border-gray-50 last:border-0"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </a>
                                ))}
                                <Button className="w-full mt-2" onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                                }}>
                                    {t('nav.contact')}
                                </Button>
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            {/* Main Content */}
            <main className="flex-grow relative z-10">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-primary-dark text-white py-12 relative z-10">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center gap-2 mb-4">
                                <img src={logo} alt="BhumiCred Logo" className="w-8 h-8 object-contain brightness-0 invert" />
                                <span className="text-xl font-display font-bold">BhumiCred</span>
                            </div>
                            <p className="text-white/70 max-w-sm">
                                {t('footer.desc')}
                            </p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">{t('footer.platform')}</h4>
                            <ul className="space-y-2 text-white/70">
                                <li><a href="#solution" className="hover:text-white transition">{t('nav.solution')}</a></li>
                                <li><a href="#how-it-works" className="hover:text-white transition">{t('nav.howItWorks')}</a></li>
                                <li><a href="#ecosystem" className="hover:text-white transition">Ecosystem</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">{t('footer.company')}</h4>
                            <ul className="space-y-2 text-white/70">
                                <li><a href="#team" className="hover:text-white transition">{t('nav.team')}</a></li>
                                <li><a href="#contact" className="hover:text-white transition">{t('nav.contact')}</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/50">
                        <p>&copy; {new Date().getFullYear()} {t('footer.rights')}</p>
                        <div className="flex gap-4 mt-4 md:mt-0">
                            <a href="#" className="hover:text-white">{t('footer.privacy')}</a>
                            <a href="#" className="hover:text-white">{t('footer.terms')}</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
