'use client';

import { motion } from 'framer-motion';

export function FounderAvatars() {
    const avatars = [
        { id: 1, gradient: 'from-blue-500 to-cyan-500' },
        { id: 2, gradient: 'from-purple-500 to-pink-500' },
        { id: 3, gradient: 'from-cyan-500 to-teal-500' },
    ];

    return (
        <div className="flex items-center gap-4">
            <div className="flex -space-x-4">
                {avatars.map((avatar, index) => (
                    <motion.div
                        key={avatar.id}
                        className="relative"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                    >
                        <div className="w-12 h-12 rounded-full p-0.5 bg-gradient-to-r from-[#0D7FF2] to-cyan-500 avatar-ring">
                            <div className={`w-full h-full rounded-full bg-gradient-to-br ${avatar.gradient} flex items-center justify-center`}>
                                <svg className="w-6 h-6 text-white/80" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                                </svg>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
            <motion.span
                className="text-gray-400 text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
            >
                Join 40+ Founders in Beta
            </motion.span>
        </div>
    );
}
