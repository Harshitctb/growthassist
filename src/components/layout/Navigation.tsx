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
        flex items-center justify-between px-6 h-16
        glass-nav rounded-2xl overflow-visible
        transition-all duration-300
        ${scrolled ? 'shadow-lg shadow-[#0D7FF2]/10' : ''}
      `}>
                {/* Logo */}
                <motion.div
                    className="flex items-center gap-2 cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                    <img
                        src="/images/4-removebg-preview.png"
                        alt="GrowthAsist"
                        className="h-10 w-auto scale-[2.5] origin-left"
                    />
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
                    className="text-xs py-1.5 px-2"
                >
                    Start Assessment
                </GlowButton>
            </div>
        </motion.nav>
    );
}
