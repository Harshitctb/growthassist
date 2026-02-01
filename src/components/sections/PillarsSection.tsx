'use client';

import { motion } from 'framer-motion';
import { ScrollReveal, StaggerContainer, staggerItem, TiltCard } from '@/components/ui';

// Icon components
function ContentIcon() {
    return (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
    );
}

function ProtocolIcon() {
    return (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    );
}

function PipelineIcon() {
    return (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
    );
}

interface PillarCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    accentColor: string;
}

function PillarCard({ icon, title, description, accentColor }: PillarCardProps) {
    return (
        <TiltCard className="h-full">
            <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                style={{
                    background: `linear-gradient(135deg, ${accentColor}15, ${accentColor}08)`,
                    border: `1px solid ${accentColor}20`,
                    boxShadow: `0 0 24px -8px ${accentColor}30`,
                }}
            >
                <span style={{ color: accentColor }}>{icon}</span>
            </div>
            <h4 className="text-xl font-semibold mb-4 text-white">{title}</h4>
            <p className="text-gray-400 leading-relaxed text-[15px]">{description}</p>
        </TiltCard>
    );
}

export function PillarsSection() {
    const pillars = [
        {
            icon: <ContentIcon />,
            title: 'Content Infrastructure',
            description: 'We scan your profile data to generate dynamic content pillars. Our system then auto-schedules posts that maintain your "Identity Tone" across every single update.',
            accentColor: '#0D7FF2',
        },
        {
            icon: <ProtocolIcon />,
            title: 'The 20-Min Protocol',
            description: 'A Chrome Extension that overlays a context-banner on your feed. It suggests meaningful comment angles based on the post\'s context, allowing for high-quality engagement in record time.',
            accentColor: '#8b5cf6',
        },
        {
            icon: <PipelineIcon />,
            title: 'Lead Pipeline OS',
            description: 'Turn views into conversations. Our system suggests context-rich messages based on profile data and recent activity, eliminating the "cold" from cold outreach.',
            accentColor: '#22d3ee',
        },
    ];

    return (
        <section id="pillars" className="relative py-32 section-glow">
            {/* Section spotlight */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px]"
                    style={{
                        background: 'radial-gradient(ellipse, rgba(13, 127, 242, 0.04) 0%, transparent 60%)',
                        filter: 'blur(40px)',
                    }}
                />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-6">
                <ScrollReveal>
                    <div className="text-center mb-16">
                        <p className="text-sm uppercase tracking-widest text-[#0D7FF2] mb-4 font-medium">
                            Infrastructure for Your Brand
                        </p>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            We focus on the <span className="gradient-text">three pillars</span> of LinkedIn success.
                        </h2>
                        <p className="text-xl text-gray-400">Authority, Engagement, and Conversion.</p>
                    </div>
                </ScrollReveal>

                <StaggerContainer className="grid md:grid-cols-3 gap-6">
                    {pillars.map((pillar) => (
                        <motion.div key={pillar.title} variants={staggerItem}>
                            <PillarCard {...pillar} />
                        </motion.div>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    );
}
