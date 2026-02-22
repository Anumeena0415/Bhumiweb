import React from 'react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className,
    icon: Icon,
    ...props
}) => {
    const variants = {
        primary: "bg-primary text-white hover:bg-primary-dark hover:shadow-lg shadow-md border-transparent",
        secondary: "bg-white text-primary border-primary hover:bg-primary/5 shadow-sm hover:shadow-md",
        outline: "bg-transparent text-primary hover:bg-primary/5 border-primary/30 hover:border-primary",
        ghost: "bg-transparent text-primary hover:bg-primary/10 border-transparent shadow-none",
        glass: "bg-white/20 backdrop-blur-md text-white border-white/30 hover:bg-white/30"
    };

    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg"
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 border focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {children}
            {Icon && <Icon className="text-xl" />}
        </motion.button>
    );
};

export default Button;
