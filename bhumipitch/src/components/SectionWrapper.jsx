import React from 'react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

const SectionWrapper = ({ children, className, id, noPadding = false }) => {
    return (
        <section
            id={id}
            className={cn(
                "relative w-full overflow-hidden",
                !noPadding && "py-16 md:py-24", // Standard padding
                className
            )}
        >
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    {children}
                </motion.div>
            </div>

            {/* Background elements can be added here or via props */}
        </section>
    );
};

export default SectionWrapper;
