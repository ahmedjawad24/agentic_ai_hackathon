'use client';

import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

export function Input({ label, className, ...props }: InputProps) {
    return (
        <div className="space-y-1.5 w-full">
            <label className="text-xs font-bold text-slate-700 uppercase px-1">{label}</label>
            <input
                className={cn(
                    "w-full px-4 py-3 rounded-xl bg-white border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900 placeholder:text-slate-400 font-medium",
                    className
                )}
                {...props}
            />
        </div>
    );
}

export function Select({ label, options, value, onChange }: {
    label: string;
    options: string[];
    value: string;
    onChange: (val: string) => void;
}) {
    return (
        <div className="space-y-2 w-full">
            <label className="text-xs font-bold text-slate-700 uppercase px-1">{label}</label>
            <div className="grid grid-cols-3 gap-2">
                {options.map(opt => (
                    <button
                        key={opt}
                        type="button"
                        onClick={() => onChange(opt)}
                        className={cn(
                            "py-2.5 rounded-xl border font-medium text-sm transition-all",
                            value === opt
                                ? "bg-blue-600 border-blue-600 text-white"
                                : "bg-white border-slate-200 text-slate-600 hover:border-blue-200"
                        )}
                    >
                        {opt}
                    </button>
                ))}
            </div>
        </div>
    );
}
