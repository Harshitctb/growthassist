'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Reaction icons with their colors
const REACTIONS = [
    { emoji: '👍', color: '#0D7FF2', label: 'like' },
    { emoji: '❤️', color: '#e74c3c', label: 'love' },
    { emoji: '💬', color: '#22d3ee', label: 'comment' },
    { emoji: '🔁', color: '#10b981', label: 'repost' },
    { emoji: '🎉', color: '#f59e0b', label: 'celebrate' },
    { emoji: '💡', color: '#8b5cf6', label: 'insightful' },
];

interface FloatingReaction {
    id: number;
    emoji: string;
    color: string;
    startX: number;
    endX: number;
    delay: number;
}

function AnimatedCounter({ end, duration = 3000 }: { end: number; duration?: number }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime: number;
        let animationFrame: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);

            // Easing function for smooth counting
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(easeOutQuart * end));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        const timeout = setTimeout(() => {
            animationFrame = requestAnimationFrame(animate);
        }, 1500);

        return () => {
            clearTimeout(timeout);
            cancelAnimationFrame(animationFrame);
        };
    }, [end, duration]);

    return <span>{count.toLocaleString()}</span>;
}

function AnalyticsGraph() {
    return (
        <svg
            className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
            viewBox="0 0 400 300"
            preserveAspectRatio="none"
        >
            <defs>
                <linearGradient id="graphGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#0D7FF2" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#0D7FF2" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#0D7FF2" />
                </linearGradient>
            </defs>

            {/* Animated graph area */}
            <motion.path
                d="M0,280 Q50,260 100,240 T200,180 T300,120 T400,60 L400,300 L0,300 Z"
                fill="url(#graphGradient)"
                initial={{ opacity: 0, pathLength: 0 }}
                animate={{ opacity: 1, pathLength: 1 }}
                transition={{ duration: 2, delay: 1, ease: 'easeOut' }}
            />

            {/* Animated graph line */}
            <motion.path
                d="M0,280 Q50,260 100,240 T200,180 T300,120 T400,60"
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.5, delay: 1, ease: 'easeOut' }}
            />

            {/* Glow effect on the line */}
            <motion.path
                d="M0,280 Q50,260 100,240 T200,180 T300,120 T400,60"
                fill="none"
                stroke="#0D7FF2"
                strokeWidth="4"
                filter="blur(8px)"
                opacity="0.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.5, delay: 1, ease: 'easeOut' }}
            />
        </svg>
    );
}

function LinkedInPostCard() {
    return (
        <motion.div
            className="relative w-full max-w-md rounded-2xl p-5"
            style={{
                background: 'linear-gradient(135deg, rgba(12, 18, 34, 0.8) 0%, rgba(15, 23, 42, 0.6) 100%)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(59, 155, 255, 0.1)',
                boxShadow: '0 8px 32px -4px rgba(0, 0, 0, 0.4), 0 0 1px 0 rgba(255, 255, 255, 0.05) inset',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
        >
            {/* Post Header */}
            <div className="flex items-start gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0D7FF2] to-cyan-500 flex items-center justify-center">
                    <span className="text-white font-bold">JD</span>
                </div>
                <div className="flex-1">
                    <div className="flex items-center gap-2">
                        <span className="font-semibold text-white">Jane Doe</span>
                        <span className="text-xs text-gray-400">• 1st</span>
                    </div>
                    <p className="text-sm text-gray-400">Founder & CEO at TechStartup | AI Enthusiast</p>
                    <p className="text-xs text-gray-500">2h • 🌐</p>
                </div>
            </div>

            {/* Post Content */}
            <div className="mb-4">
                <p className="text-gray-200 text-sm leading-relaxed">
                    Just deployed our AI content system and the results are incredible! 🚀
                    <br /><br />
                    <span className="text-[#0D7FF2]">→ 3x more engagement</span><br />
                    <span className="text-cyan-400">→ 10 hours saved per week</span><br />
                    <span className="text-emerald-400">→ 50% more qualified leads</span>
                    <br /><br />
                    The future of LinkedIn growth is here.
                    <br />
                    <span className="text-[#0D7FF2]">#LinkedInGrowth #AIAutomation #SaaS</span>
                </p>
            </div>

            {/* Engagement Stats */}
            <div className="flex items-center justify-between py-3 border-t border-b border-white/10 mb-3">
                <div className="flex items-center gap-1">
                    <div className="flex -space-x-1">
                        <span className="w-5 h-5 rounded-full bg-[#0D7FF2] flex items-center justify-center text-[10px]">👍</span>
                        <span className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-[10px]">❤️</span>
                        <span className="w-5 h-5 rounded-full bg-yellow-500 flex items-center justify-center text-[10px]">🎉</span>
                    </div>
                    <span className="text-sm text-gray-400 ml-1">
                        <AnimatedCounter end={2847} duration={4000} />
                    </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span><AnimatedCounter end={189} duration={3500} /> comments</span>
                    <span><AnimatedCounter end={67} duration={3000} /> reposts</span>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between">
                {[
                    { icon: '👍', label: 'Like' },
                    { icon: '💬', label: 'Comment' },
                    { icon: '🔁', label: 'Repost' },
                    { icon: '📤', label: 'Send' },
                ].map((action) => (
                    <button
                        key={action.label}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/5 transition-colors text-gray-400 text-sm"
                    >
                        <span>{action.icon}</span>
                        <span className="hidden sm:inline">{action.label}</span>
                    </button>
                ))}
            </div>

            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#0D7FF2]/20 via-cyan-500/20 to-[#0D7FF2]/20 rounded-2xl blur-xl opacity-50 -z-10" />
        </motion.div>
    );
}

export function LinkedInEngagementAnimation() {
    const [reactions, setReactions] = useState<FloatingReaction[]>([]);
    const reactionIdRef = useRef(0);

    const spawnReactions = useCallback(() => {
        const batchSize = 2 + Math.floor(Math.random() * 2); // 2-3 reactions per batch
        const newReactions: FloatingReaction[] = [];
        const currentId = reactionIdRef.current;

        for (let i = 0; i < batchSize; i++) {
            const reaction = REACTIONS[Math.floor(Math.random() * REACTIONS.length)];
            newReactions.push({
                id: currentId + i,
                emoji: reaction.emoji,
                color: reaction.color,
                startX: -100 + Math.random() * 200, // Random start position
                endX: -50 + Math.random() * 100, // Slight drift
                delay: i * 0.15,
            });
        }

        reactionIdRef.current += batchSize;
        setReactions(prev => [...prev, ...newReactions]);

        // Remove old reactions
        setTimeout(() => {
            setReactions(prev => prev.filter(r => !newReactions.some(nr => nr.id === r.id)));
        }, 3500);
    }, []);

    useEffect(() => {
        // Initial spawn after delay
        const initialTimeout = setTimeout(spawnReactions, 1500);

        // Continuous spawning
        const interval = setInterval(spawnReactions, 800);

        return () => {
            clearTimeout(initialTimeout);
            clearInterval(interval);
        };
    }, [spawnReactions]);

    return (
        <div className="relative w-full max-w-lg mx-auto">
            {/* Analytics Graph Background */}
            <AnalyticsGraph />

            {/* LinkedIn Post Card */}
            <LinkedInPostCard />

            {/* Floating Reactions */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <AnimatePresence>
                    {reactions.map((reaction) => (
                        <motion.div
                            key={reaction.id}
                            className="absolute left-1/2 bottom-0"
                            initial={{
                                x: reaction.startX,
                                y: 0,
                                opacity: 0,
                                scale: 0.5
                            }}
                            animate={{
                                x: [reaction.startX, reaction.startX + reaction.endX * 0.5, reaction.startX + reaction.endX],
                                y: [0, -150, -300],
                                opacity: [0, 1, 1, 0],
                                scale: [0.5, 1.2, 1, 0.8],
                            }}
                            exit={{ opacity: 0 }}
                            transition={{
                                duration: 3,
                                delay: reaction.delay,
                                ease: [0.25, 0.1, 0.25, 1],
                                times: [0, 0.3, 0.7, 1],
                            }}
                            style={{
                                filter: `drop-shadow(0 0 8px ${reaction.color}40)`,
                            }}
                        >
                            <span className="text-2xl">{reaction.emoji}</span>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Ambient glow effects */}
            <motion.div
                className="absolute -top-20 -left-20 w-40 h-40 rounded-full bg-[#0D7FF2]/20 blur-3xl"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />
            <motion.div
                className="absolute -bottom-20 -right-20 w-40 h-40 rounded-full bg-cyan-500/20 blur-3xl"
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 2,
                }}
            />
        </div>
    );
}
