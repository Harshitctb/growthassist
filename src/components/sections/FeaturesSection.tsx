'use client';

import { motion } from 'framer-motion';
import { ScrollReveal, TiltCard } from '@/components/ui';

function StreakDashboard() {
    const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
    const activeIndexes = [0, 1, 2, 3, 4];

    return (
        <TiltCard className="h-full">
            <h3 className="text-xl font-bold mb-3 text-white">Reputation Streak Dashboard</h3>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                The LinkedIn algorithm rewards consistency over intensity. Our dashboard tracks your
                streaks for posting, commenting, and connecting.
            </p>

            <div className="grid grid-cols-7 gap-2">
                {days.map((day, index) => {
                    const isActive = activeIndexes.includes(index);
                    return (
                        <motion.div
                            key={day}
                            className="aspect-square rounded-xl flex flex-col items-center justify-center relative overflow-hidden"
                            style={{
                                background: isActive
                                    ? 'linear-gradient(135deg, #0D7FF2, #0a66c2)'
                                    : 'rgba(255, 255, 255, 0.02)',
                                border: isActive
                                    ? '1px solid rgba(59, 155, 255, 0.3)'
                                    : '1px solid rgba(255, 255, 255, 0.05)',
                                boxShadow: isActive
                                    ? '0 4px 20px -4px rgba(13, 127, 242, 0.4)'
                                    : 'none',
                            }}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08 }}
                        >
                            <span className={`text-[10px] uppercase tracking-wider mb-1 ${isActive ? 'text-white/80' : 'text-gray-500'}`}>
                                {day}
                            </span>
                            {isActive && (
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            )}
                        </motion.div>
                    );
                })}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/5">
                {[
                    { label: 'Posts', value: '12' },
                    { label: 'Comments', value: '47' },
                    { label: 'Connects', value: '23' },
                ].map((stat) => (
                    <div key={stat.label} className="text-center">
                        <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</div>
                    </div>
                ))}
            </div>
        </TiltCard>
    );
}

function FeatureCard({ icon, title, description, accent = false, accentColor = '#0D7FF2' }: {
    icon: React.ReactNode;
    title: string;
    description: string;
    accent?: boolean;
    accentColor?: string;
}) {
    if (accent) {
        return (
            <motion.div
                className="rounded-2xl p-6 h-full relative overflow-hidden"
                style={{
                    background: `linear-gradient(135deg, ${accentColor}, ${accentColor}dd)`,
                    boxShadow: `0 8px 32px -8px ${accentColor}60`,
                }}
                whileHover={{
                    scale: 1.02,
                    boxShadow: `0 12px 40px -8px ${accentColor}70`,
                }}
                transition={{ type: 'spring', stiffness: 300 }}
            >
                <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-white"
                    style={{ background: 'rgba(255, 255, 255, 0.15)' }}
                >
                    {icon}
                </div>
                <h4 className="text-xl font-semibold mb-2 text-white">{title}</h4>
                <p className="text-white/80 text-sm leading-relaxed">{description}</p>

                {/* Ambient glow */}
                <div
                    className="absolute -top-10 -right-10 w-32 h-32 rounded-full"
                    style={{
                        background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15), transparent 60%)',
                    }}
                />
            </motion.div>
        );
    }

    return (
        <TiltCard className="h-full">
            <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{
                    background: `linear-gradient(135deg, ${accentColor}15, ${accentColor}08)`,
                    border: `1px solid ${accentColor}20`,
                    boxShadow: `0 0 20px -8px ${accentColor}30`,
                }}
            >
                <span style={{ color: accentColor }}>{icon}</span>
            </div>
            <h4 className="text-lg font-semibold mb-2 text-white">{title}</h4>
            <p className="text-gray-400 text-sm italic leading-relaxed">{description}</p>
        </TiltCard>
    );
}

export function FeaturesSection() {
    return (
        <section id="features" className="relative py-32 overflow-hidden section-glow">
            {/* Section spotlight */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px]"
                    style={{
                        background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(13, 127, 242, 0.06) 0%, transparent 60%)',
                    }}
                />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-6">
                <ScrollReveal>
                    <div className="text-center mb-16">
                        <p className="text-sm uppercase tracking-widest text-[#0D7FF2] mb-4 font-medium">
                            System Features
                        </p>
                        <h2 className="text-4xl md:text-5xl font-bold">
                            Built for <span className="gradient-text">Founders who Execute</span>
                        </h2>
                    </div>
                </ScrollReveal>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Left - Streak Dashboard */}
                    <ScrollReveal delay={0.1}>
                        <StreakDashboard />
                    </ScrollReveal>

                    {/* Right - Feature Cards */}
                    <div className="space-y-6">
                        <ScrollReveal delay={0.2}>
                            <FeatureCard
                                accent
                                accentColor="#0D7FF2"
                                icon={
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                }
                                title="Identity Scan"
                                description="Upload your data or connect your LinkedIn. Our AI calibrates your unique voice, tone, and authority domains."
                            />
                        </ScrollReveal>

                        <ScrollReveal delay={0.3}>
                            <FeatureCard
                                accentColor="#22d3ee"
                                icon={
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                    </svg>
                                }
                                title="Smart DMs"
                                description="Drafting reply based on recipient's last post..."
                            />
                        </ScrollReveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
