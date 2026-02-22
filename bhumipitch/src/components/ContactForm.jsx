import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiCheck } from 'react-icons/hi';
import Button from './Button';
import { useLanguage } from '../context/LanguageContext';

const ContactForm = () => {
    const { t } = useLanguage();
    const [status, setStatus] = useState('idle'); // idle, submitting, success, error

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('submitting');
        // Simulate API call
        setTimeout(() => {
            setStatus('success');
            // Reset after delay
            setTimeout(() => setStatus('idle'), 3000);
        }, 1500);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 w-full">
            <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-gray-700">{t('contact.form.name.label')}</label>
                <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder={t('contact.form.name.placeholder')}
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-700">{t('contact.form.email.label')}</label>
                <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder={t('contact.form.email.placeholder')}
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-700">{t('contact.form.message.label')}</label>
                <textarea
                    id="message"
                    required
                    rows="4"
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                    placeholder={t('contact.form.message.placeholder')}
                ></textarea>
            </div>

            <Button
                type="submit"
                className="w-full"
                disabled={status === 'submitting' || status === 'success'}
            >
                {status === 'idle' && <span>{t('contact.form.submit.idle')}</span>}
                {status === 'submitting' && <span className="animate-pulse">{t('contact.form.submit.sending')}</span>}
                {status === 'success' && (
                    <motion.span
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="flex items-center gap-2"
                    >
                        <HiCheck className="text-xl" /> {t('contact.form.submit.success')}
                    </motion.span>
                )}
            </Button>

            <AnimatePresence>
                {status === 'success' && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-green-600 text-sm text-center mt-2"
                    >
                        {t('contact.form.successMsg')}
                    </motion.div>
                )}
            </AnimatePresence>
        </form>
    );
};

export default ContactForm;
