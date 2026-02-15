'use client';

import { motion } from 'framer-motion';
import { RiskLevel } from '@/lib/risk-engine';
import { cn } from '@/lib/utils';

interface RiskMeterProps {
    score: number;
}

export function RiskMeter({ score }: RiskMeterProps) {
    // Score is now 0-100
    const normalizedScore = Math.min(Math.max(score, 0), 100);

    const getLevel = (s: number): RiskLevel => {
        if (s >= 70) return 'High';
        if (s >= 40) return 'Moderate';
        return 'Low';
    };

    const level = getLevel(normalizedScore);

    const colors = {
        Low: 'text-emerald-500',
        Moderate: 'text-amber-500',
        High: 'text-red-500'
    };

    const bgColors = {
        Low: 'bg-emerald-500',
        Moderate: 'bg-amber-500',
        High: 'bg-red-500'
    };

    const strokeColors = {
        Low: '#10b981',
        Moderate: '#f59e0b',
        High: '#ef4444'
    };

    return (
        <div className="flex flex-col items-center">
            <div className="relative w-48 h-48">
                {/* Shadow Ring */}
                <div className="absolute inset-2 rounded-full shadow-[inset_0_2px_10px_rgba(0,0,0,0.02)] border border-slate-50" />

                <svg className="w-full h-full transform -rotate-90">
                    {/* Background Circle */}
                    <circle
                        cx="96"
                        cy="96"
                        r="80"
                        fill="none"
                        stroke="#f1f5f9"
                        strokeWidth="12"
                    />
                    {/* Progress Circle with Gradient-like stroke */}
                    <motion.circle
                        cx="96"
                        cy="96"
                        r="80"
                        fill="none"
                        stroke={strokeColors[level]}
                        strokeWidth="12"
                        strokeDasharray="502.6"
                        initial={{ strokeDashoffset: 502.6 }}
                        animate={{ strokeDashoffset: 502.6 - (502.6 * normalizedScore) / 100 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        strokeLinecap="round"
                    />
                </svg>

                {/* Center Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="flex flex-col items-center bg-white w-32 h-32 rounded-full shadow-sm border border-slate-50 justify-center">
                        <motion.span
                            key={score}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-5xl font-black text-slate-800 tracking-tighter"
                        >
                            {score}
                        </motion.span>
                        <span className={cn("text-[10px] font-black uppercase tracking-[0.2em] mt-1", colors[level])}>
                            {level}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
