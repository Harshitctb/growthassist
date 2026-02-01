'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Fixed particle positions for SSR compatibility
const PARTICLE_POSITIONS = [
    { left: 5, top: 10 },
    { left: 15, top: 25 },
    { left: 25, top: 15 },
    { left: 35, top: 45 },
    { left: 45, top: 30 },
    { left: 55, top: 20 },
    { left: 65, top: 50 },
    { left: 75, top: 35 },
    { left: 85, top: 55 },
    { left: 95, top: 40 },
    { left: 10, top: 60 },
    { left: 20, top: 75 },
    { left: 30, top: 85 },
    { left: 40, top: 70 },
    { left: 50, top: 65 },
    { left: 60, top: 80 },
    { left: 70, top: 90 },
    { left: 80, top: 45 },
    { left: 90, top: 25 },
    { left: 50, top: 50 },
];

export function FloatingGrid() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Corner radial glow - Top Left (Blue) */}
            <div
                className="absolute -top-1/4 -left-1/4 w-[800px] h-[800px] rounded-full"
                style={{
                    background: 'radial-gradient(circle, rgba(13, 127, 242, 0.12) 0%, rgba(13, 127, 242, 0.04) 40%, transparent 70%)',
                    filter: 'blur(40px)',
                }}
            />

            {/* Corner radial glow - Top Right (Purple) */}
            <div
                className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full"
                style={{
                    background: 'radial-gradient(circle, rgba(139, 92, 246, 0.10) 0%, rgba(139, 92, 246, 0.03) 40%, transparent 70%)',
                    filter: 'blur(40px)',
                }}
            />

            {/* Corner radial glow - Bottom Left (Cyan) */}
            <motion.div
                className="absolute -bottom-1/4 -left-1/4 w-[700px] h-[700px] rounded-full aura-effect"
                style={{
                    background: 'radial-gradient(circle, rgba(34, 211, 238, 0.08) 0%, rgba(34, 211, 238, 0.02) 40%, transparent 70%)',
                    filter: 'blur(50px)',
                }}
            />

            {/* Corner radial glow - Bottom Right (Blue) */}
            <motion.div
                className="absolute -bottom-1/4 -right-1/4 w-[800px] h-[800px] rounded-full"
                style={{
                    background: 'radial-gradient(circle, rgba(13, 127, 242, 0.10) 0%, rgba(13, 127, 242, 0.03) 40%, transparent 70%)',
                    filter: 'blur(50px)',
                }}
                animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.8, 1, 0.8],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />

            {/* Floating gradient blob - Center */}
            <motion.div
                className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full"
                style={{
                    background: 'radial-gradient(ellipse, rgba(13, 127, 242, 0.06) 0%, transparent 60%)',
                    filter: 'blur(60px)',
                }}
                animate={{
                    x: ['-50%', '-45%', '-55%', '-50%'],
                    y: [0, 30, -20, 0],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />

            {/* Floating gradient blob - Secondary */}
            <motion.div
                className="absolute top-2/3 right-1/4 w-[400px] h-[400px] rounded-full"
                style={{
                    background: 'radial-gradient(ellipse, rgba(139, 92, 246, 0.05) 0%, transparent 60%)',
                    filter: 'blur(50px)',
                }}
                animate={{
                    x: [0, 40, -20, 0],
                    y: [0, -30, 20, 0],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 3,
                }}
            />

            {/* Grid pattern overlay */}
            <svg
                className="absolute inset-0 w-full h-full floating-grid opacity-[0.03]"
                preserveAspectRatio="none"
            >
                <defs>
                    <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
                        <path
                            d="M 80 0 L 0 0 0 80"
                            fill="none"
                            stroke="rgba(59, 155, 255, 0.5)"
                            strokeWidth="0.5"
                        />
                    </pattern>
                    <linearGradient id="gridFade" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="white" stopOpacity="0.2" />
                        <stop offset="50%" stopColor="white" stopOpacity="1" />
                        <stop offset="100%" stopColor="white" stopOpacity="0.2" />
                    </linearGradient>
                    <mask id="gridMask">
                        <rect width="100%" height="100%" fill="url(#gridFade)" />
                    </mask>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" mask="url(#gridMask)" />
            </svg>

            {/* Horizontal gradient lines */}
            <div className="absolute inset-0 opacity-[0.02]">
                {[0, 1, 2, 3, 4].map((i) => (
                    <div
                        key={i}
                        className="absolute w-full h-px"
                        style={{
                            top: `${20 + i * 15}%`,
                            background: 'linear-gradient(90deg, transparent, rgba(59, 155, 255, 0.3), transparent)',
                        }}
                    />
                ))}
            </div>

            {/* Floating particles - only render after mount */}
            {mounted && PARTICLE_POSITIONS.map((pos, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 rounded-full"
                    style={{
                        background: i % 3 === 0
                            ? 'rgba(13, 127, 242, 0.6)'
                            : i % 3 === 1
                                ? 'rgba(34, 211, 238, 0.5)'
                                : 'rgba(139, 92, 246, 0.4)',
                        left: `${pos.left}%`,
                        top: `${pos.top}%`,
                        boxShadow: i % 3 === 0
                            ? '0 0 8px rgba(13, 127, 242, 0.4)'
                            : i % 3 === 1
                                ? '0 0 8px rgba(34, 211, 238, 0.3)'
                                : '0 0 8px rgba(139, 92, 246, 0.3)',
                    }}
                    animate={{
                        y: [0, -25, 0],
                        opacity: [0.3, 0.7, 0.3],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 4 + (i % 3),
                        repeat: Infinity,
                        delay: (i % 5) * 0.5,
                        ease: 'easeInOut',
                    }}
                />
            ))}

            {/* Spotlight effect - top center */}
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px]"
                style={{
                    background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(13, 127, 242, 0.08) 0%, transparent 60%)',
                }}
            />
        </div>
    );
}
