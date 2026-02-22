import React from 'react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

const Card = ({ children, className, hover = true, ...props }) => {
    return (
        <motion.div
            whileHover={hover ? { y: -5, boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.1)" } : {}}
            transition={{ duration: 0.3 }}
            className={cn(
                "bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8 transition-colors hover:border-primary/20",
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default Card;
