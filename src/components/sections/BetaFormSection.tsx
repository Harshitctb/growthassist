'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal, GlowButton } from '@/components/ui';

export function BetaFormSection() {
    const [formData, setFormData] = useState({
        fullName: '',
        linkedinUrl: '',
        currentStage: '',
        workEmail: '',
        reason: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    const stages = [
        'Idea Stage / Early Thinking',
        'Pre-Seed / Seed Founder',
        'Growth Stage (Series A+)',
        'Solo-Founder / Consultant',
        'Executive / Corporate Leader',
    ];

    return (
        <section id="beta-form" className="relative py-32 section-glow">
            {/* Section spotlight */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]"
                    style={{
                        background: 'radial-gradient(ellipse, rgba(13, 127, 242, 0.06) 0%, transparent 60%)',
                        filter: 'blur(40px)',
                    }}
                />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6">
                <ScrollReveal>
                    <AnimatePresence mode="wait">
                        {isSubmitted ? (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="glass-card rounded-3xl p-10 text-center"
                            >
                                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#0D7FF2]/20 to-cyan-500/20 border border-[#0D7FF2]/30 flex items-center justify-center mx-auto mb-6">
                                    <svg className="w-10 h-10 text-[#0D7FF2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h4 className="text-2xl font-bold mb-4 gradient-text">Application Received!</h4>
                                <p className="text-gray-400">
                                    We'll review your profile and reach out within 48 hours to schedule your Strategy Assessment.
                                </p>
                            </motion.div>
                        ) : (
                            <motion.form
                                key="form"
                                onSubmit={handleSubmit}
                                className="glass-card rounded-3xl p-8 md:p-10"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                {/* Header */}
                                <div className="text-center mb-8">
                                    <h2 className="text-sm uppercase tracking-widest text-cyan-400 mb-2">Founder Beta</h2>
                                    <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                                        Apply for Early Access
                                    </h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        We are filtering for 50 high-intent users who want a serious system for growth.
                                        Selected users get a <span className="text-white font-medium">15-minute Strategy Assessment</span> to calibrate their AI identity.
                                    </p>
                                </div>

                                {/* Form Fields */}
                                <div className="grid md:grid-cols-2 gap-6 mb-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="Jane Doe"
                                            value={formData.fullName}
                                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                            required
                                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 transition-all"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">LinkedIn URL</label>
                                        <input
                                            type="url"
                                            placeholder="https://linkedin.com/in/..."
                                            value={formData.linkedinUrl}
                                            onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                                            required
                                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6 mb-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Current Stage</label>
                                        <select
                                            value={formData.currentStage}
                                            onChange={(e) => setFormData({ ...formData, currentStage: e.target.value })}
                                            required
                                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white transition-all appearance-none cursor-pointer"
                                            style={{
                                                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                                                backgroundRepeat: 'no-repeat',
                                                backgroundPosition: 'right 1rem center',
                                                backgroundSize: '1.5rem'
                                            }}
                                        >
                                            <option value="" disabled className="bg-gray-900">Select your stage...</option>
                                            {stages.map((stage) => (
                                                <option key={stage} value={stage} className="bg-gray-900">{stage}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Work Email</label>
                                        <input
                                            type="email"
                                            placeholder="jane@company.com"
                                            value={formData.workEmail}
                                            onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                                            required
                                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Why is a LinkedIn system important to you right now?
                                    </label>
                                    <textarea
                                        placeholder="e.g. Scaling my agency, raising a seed round, building authority..."
                                        value={formData.reason}
                                        onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                                        rows={4}
                                        required
                                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 transition-all resize-none"
                                    />
                                </div>

                                {/* Submit Button */}
                                <GlowButton type="submit" className="w-full text-lg py-4">
                                    {isSubmitting ? (
                                        <span className="flex items-center gap-3">
                                            <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                            </svg>
                                            Processing...
                                        </span>
                                    ) : (
                                        'Request My Assessment Session'
                                    )}
                                </GlowButton>

                                <p className="text-center text-gray-500 text-xs mt-4">
                                    Requires 15-minute 1:1 call to build your Content Pillars.
                                </p>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </ScrollReveal>
            </div>
        </section>
    );
}
