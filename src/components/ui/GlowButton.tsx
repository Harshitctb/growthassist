'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlowButtonProps {
    children: ReactNode;
    onClick?: () => void;
    className?: string;
    type?: 'button' | 'submit';
}

export function GlowButton({ children, onClick, className = '', type = 'button' }: GlowButtonProps) {
    return (
        <motion.button
            type={type}
            onClick={onClick}
            className={`btn-glow px-8 py-4 rounded-xl font-semibold text-white relative overflow-hidden ${className}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
        >
            <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-400 opacity-0"
                whileHover={{ opacity: 0.3 }}
                transition={{ duration: 0.3 }}
            />
            <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
        </motion.button>
    );
}
