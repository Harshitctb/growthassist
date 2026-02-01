'use client';

import { motion } from 'framer-motion';

export function Footer() {
    return (
        <footer className="relative py-16 border-t border-white/5">
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <motion.div
                        className="flex items-center gap-2"
                        whileHover={{ scale: 1.02 }}
                    >
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0D7FF2] to-cyan-500 flex items-center justify-center">
                            <span className="text-white font-bold text-lg">A</span>
                        </div>
                        <span className="text-xl font-bold gradient-text">ALeadMate</span>
                    </motion.div>

                    <div className="flex items-center gap-6">
                        <a href="#philosophy" className="text-gray-400 hover:text-white text-sm transition-colors">
                            Philosophy
                        </a>
                        <a href="#pillars" className="text-gray-400 hover:text-white text-sm transition-colors">
                            The System
                        </a>
                        <a href="#features" className="text-gray-400 hover:text-white text-sm transition-colors">
                            Features
                        </a>
                    </div>

                    <p className="text-gray-500 text-sm">
                        © 2026 ALeadMate.com — The System for Modern Growth.
                    </p>
                </div>
            </div>
        </footer>
    );
}
