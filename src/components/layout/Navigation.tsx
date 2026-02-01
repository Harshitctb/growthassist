'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GlowButton } from '@/components/ui';

export function Navigation() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <motion.nav
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <div className={`
        flex items-center justify-between px-6 py-3
        glass-nav rounded-2xl
        transition-all duration-300
        ${scrolled ? 'shadow-lg shadow-[#0D7FF2]/10' : ''}
      `}>
                {/* Logo */}
                <motion.div
                    className="flex items-center gap-2 cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0D7FF2] to-cyan-500 flex items-center justify-center">
                        <span className="text-white font-bold text-base">A</span>
                    </div>
                    <span className="text-lg font-bold gradient-text">ALeadMate</span>
                </motion.div>

                {/* Navigation Links - Hidden on mobile */}
                <div className="hidden md:flex items-center gap-8">
                    <button
                        onClick={() => scrollToSection('philosophy')}
                        className="text-gray-300 hover:text-white text-sm transition-colors"
                    >
                        Philosophy
                    </button>
                    <button
                        onClick={() => scrollToSection('pillars')}
                        className="text-gray-300 hover:text-white text-sm transition-colors"
                    >
                        The System
                    </button>
                    <button
                        onClick={() => scrollToSection('features')}
                        className="text-gray-300 hover:text-white text-sm transition-colors"
                    >
                        Features
                    </button>
                </div>

                {/* CTA Button */}
                <GlowButton
                    onClick={() => scrollToSection('beta-form')}
                    className="text-sm py-2 px-5"
                >
                    Start Assessment
                </GlowButton>
            </div>
        </motion.nav>
    );
}
