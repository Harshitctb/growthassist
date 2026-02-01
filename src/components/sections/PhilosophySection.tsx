'use client';

import { motion } from 'framer-motion';
import { ScrollReveal, TiltCard } from '@/components/ui';

function CodeTerminal() {
    const lines = [
        '// Identity Calibration Complete...',
        '// Tone: Founder / Strategic / Direct',
        '// Pillars: SaaS Growth, AI Systems',
    ];

    return (
        <motion.div
            className="code-block rounded-2xl p-6 font-mono text-sm relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            {/* Leverage Badge */}
            <div className="absolute -top-0 right-4 transform translate-y-1/2">
                <span className="leverage-badge">Leverage 10x</span>
            </div>

            {/* Terminal Header */}
            <div className="flex items-center gap-2 mb-5 pb-4 border-b border-white/5">
                <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/60" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                    <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="text-gray-500 text-xs ml-2">identity-scan.ts</span>
            </div>

            {/* Code Lines */}
            {lines.map((line, index) => (
                <motion.div
                    key={index}
                    className="text-cyan-400 mb-2 flex items-center gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.2 }}
                >
                    <span className="text-gray-600 text-xs w-4">{index + 1}</span>
                    {line}
                </motion.div>
            ))}

            {/* Animated Progress Lines */}
            <div className="mt-6 space-y-2">
                {[1, 2, 3].map((_, i) => (
                    <div key={i} className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full rounded-full"
                            style={{
                                background: `linear-gradient(90deg, rgba(13, 127, 242, 0.4), rgba(34, 211, 238, 0.3))`,
                            }}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${60 + i * 15}%` }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.8 + i * 0.2, duration: 1, ease: 'easeOut' }}
                        />
                    </div>
                ))}
            </div>

            {/* Ambient glow */}
            <div
                className="absolute -bottom-20 -right-20 w-40 h-40 rounded-full"
                style={{
                    background: 'radial-gradient(circle, rgba(34, 211, 238, 0.15), transparent 70%)',
                    filter: 'blur(30px)',
                }}
            />
        </motion.div>
    );
}

export function PhilosophySection() {
    return (
        <section id="philosophy" className="relative py-32 overflow-hidden section-glow">
            {/* Section spotlight */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px]"
                    style={{
                        background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(139, 92, 246, 0.05) 0%, transparent 60%)',
                    }}
                />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-6">
                <ScrollReveal>
                    <div className="text-center mb-16">
                        <p className="text-sm uppercase tracking-widest text-[#0D7FF2] mb-4 font-medium">
                            The ALeadMate Philosophy
                        </p>
                        <h2 className="text-4xl md:text-5xl font-bold">
                            Why Tools Fail and <span className="gradient-text">Systems Win.</span>
                        </h2>
                    </div>
                </ScrollReveal>

                <div className="grid lg:grid-cols-2 gap-8 mb-12">
                    <ScrollReveal delay={0.1}>
                        <TiltCard className="h-full">
                            <div className="flex items-start gap-4">
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                                    style={{
                                        background: 'linear-gradient(135deg, rgba(13, 127, 242, 0.15), rgba(13, 127, 242, 0.05))',
                                        border: '1px solid rgba(13, 127, 242, 0.2)',
                                        boxShadow: '0 0 20px -8px rgba(13, 127, 242, 0.3)',
                                    }}
                                >
                                    <svg className="w-5 h-5 text-[#0D7FF2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold mb-3 text-white">Tools are one-off. Systems are compounding.</h4>
                                    <p className="text-gray-400 leading-relaxed">
                                        Most AI tools just generate a post. Our system builds a{' '}
                                        <span className="text-[#22d3ee] font-medium">12-month reputation roadmap</span>{' '}
                                        that gains momentum every single day.
                                    </p>
                                </div>
                            </div>
                        </TiltCard>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <TiltCard className="h-full">
                            <div className="flex items-start gap-4">
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                                    style={{
                                        background: 'linear-gradient(135deg, rgba(34, 211, 238, 0.15), rgba(34, 211, 238, 0.05))',
                                        border: '1px solid rgba(34, 211, 238, 0.2)',
                                        boxShadow: '0 0 20px -8px rgba(34, 211, 238, 0.3)',
                                    }}
                                >
                                    <span className="text-lg font-bold text-[#22d3ee]">10x</span>
                                </div>
                                <div>
                                    <h4 className="text-xl font-semibold mb-3 text-white">Authenticity can't be "Zero Effort".</h4>
                                    <p className="text-gray-400 leading-relaxed">
                                        We don't replace you. We provide the{' '}
                                        <span className="text-[#22d3ee] font-medium">10x leverage</span>{' '}
                                        so your 20 minutes of daily engagement yields the results of a full-time marketing team.
                                    </p>
                                </div>
                            </div>
                        </TiltCard>
                    </ScrollReveal>
                </div>

                <ScrollReveal delay={0.3}>
                    <CodeTerminal />
                </ScrollReveal>
            </div>
        </section>
    );
}
