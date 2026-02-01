'use client';

import { motion } from 'framer-motion';
import { FloatingGrid, GlowButton, LinkedInEngagementAnimation } from '@/components/ui';

export function HeroSection() {
    const scrollToForm = () => {
        document.getElementById('beta-form')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
            <FloatingGrid />

            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Column - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        {/* Status Badge */}
                        <motion.div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                            <span className="text-sm text-gray-300">The System for Modern Growth</span>
                        </motion.div>

                        {/* Main Headline */}
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                            <span className="text-white">Stop Using Tools.</span>
                            <br />
                            <span className="gradient-text">Enter the System.</span>
                        </h1>

                        {/* Subheadline */}
                        <p className="text-lg text-gray-400 max-w-xl mb-8 leading-relaxed">
                            LinkedIn growth isn't about the "next AI feature." It's about a{' '}
                            <span className="text-white font-medium">consistent system</span>. ALeadMate provides the
                            infrastructure to build your authority, automate your pillars, and convert leads—at scale.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-start gap-4 mb-8">
                            <GlowButton onClick={scrollToForm} className="text-lg pulse-glow">
                                Start My Assessment
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </GlowButton>

                            {/* Social Proof */}
                            <div className="flex items-center gap-3">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div
                                            key={i}
                                            className="w-10 h-10 rounded-full border-2 border-[#0a0a0a] bg-gradient-to-br from-[#0D7FF2]/50 to-cyan-500/50 flex items-center justify-center"
                                        >
                                            <span className="text-white/80 text-xs font-semibold">{String.fromCharCode(64 + i)}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="text-sm">
                                    <span className="text-white font-medium">40+ Founders</span>
                                    <br />
                                    <span className="text-gray-500">in Beta</span>
                                </div>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="flex items-center gap-8 pt-6 border-t border-white/10">
                            {[
                                { value: '3x', label: 'Engagement' },
                                { value: '10hrs', label: 'Saved/Week' },
                                { value: '50%', label: 'More Leads' },
                            ].map((stat) => (
                                <div key={stat.label}>
                                    <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                                    <div className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column - Animation */}
                    <motion.div
                        className="hidden lg:block"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <LinkedInEngagementAnimation />
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </motion.div>
        </section>
    );
}
