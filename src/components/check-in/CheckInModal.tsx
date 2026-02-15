'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard, Button } from '@/components/ui/base';
import { Input, Select } from '@/components/ui/forms';
import { useAppState } from '@/lib/context';
import { HealthMetrics, RiskResult, calculateRisk } from '@/lib/risk-engine';
import { X, Thermometer, AlertCircle, CheckCircle2, FileText, ArrowRight, Activity, Clipboard } from 'lucide-react';
import { cn } from '@/lib/utils';

export function CheckInModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const { submitCheckIn, activePatient } = useAppState();
    const [step, setStep] = useState<'form' | 'agent' | 'result'>('form');
    const [metrics, setMetrics] = useState<HealthMetrics>({
        temperature: 98.6,
        painLevel: 5,
        medicationTaken: true,
        fatigueLevel: 'Low',
        newSymptoms: '',
        isWoundDischarge: false,
        isPainSpreading: false
    });
    const [result, setResult] = useState<RiskResult | null>(null);

    // Protocol Logic
    const isFeverDetected = metrics.temperature >= 100.4;
    const isPainRising = activePatient && activePatient.history.length > 0 &&
        metrics.painLevel > activePatient.history[activePatient.history.length - 1].metrics.painLevel;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isFeverDetected || isPainRising) {
            setStep('agent');
        } else {
            finalizeAssessment();
        }
    };

    const finalizeAssessment = () => {
        const risk = calculateRisk(metrics, activePatient?.history || []);
        setResult(risk);
        submitCheckIn(metrics);
        setStep('result');
    };

    const reset = () => {
        setStep('form');
        setMetrics({
            temperature: 98.6,
            painLevel: 5,
            medicationTaken: true,
            fatigueLevel: 'Low',
            newSymptoms: '',
            isWoundDischarge: false,
            isPainSpreading: false
        });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={reset}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="relative w-full max-w-lg"
            >
                <GlassCard className="p-0 overflow-hidden shadow-2xl border-white/20">
                    <div className="flex justify-between items-center p-6 border-b border-slate-100 bg-white/50 backdrop-blur-xl">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                                <Activity className="w-4 h-4 text-white" />
                            </div>
                            <h2 className="text-xl font-black text-slate-800 uppercase tracking-tighter">
                                {step === 'form' ? "Health Check-in" : step === 'agent' ? "Clinical Follow-up" : "Assessment"}
                            </h2>
                        </div>
                        <button onClick={reset} className="text-slate-400 hover:text-slate-600 transition-colors">
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="p-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
                        <AnimatePresence mode="wait">
                            {step === 'form' && (
                                <motion.form
                                    key="form"
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 10 }}
                                    onSubmit={handleSubmit}
                                    className="space-y-6"
                                >
                                    <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100/50 mb-2">
                                        <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Protocol: Post-Appendectomy</p>
                                        <p className="text-xs text-blue-800/70 font-medium italic">Monitoring for protocol deviations and temporal symptom trends.</p>
                                    </div>

                                    <Input
                                        label="Systemic Temperature (°F)"
                                        type="number"
                                        step="0.1"
                                        value={metrics.temperature}
                                        onChange={e => setMetrics({ ...metrics, temperature: parseFloat(e.target.value) })}
                                        required
                                    />

                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-700 uppercase px-1">Pain Intensity (0-10)</label>
                                        <input
                                            type="range" min="0" max="10"
                                            value={metrics.painLevel}
                                            onChange={e => setMetrics({ ...metrics, painLevel: parseInt(e.target.value) })}
                                            className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                        />
                                        <div className="flex justify-between text-[10px] font-black text-slate-600 px-1 uppercase tracking-tighter">
                                            <span>No Pain</span>
                                            <span className="text-blue-600 text-sm font-black">{metrics.painLevel}</span>
                                            <span>Severe</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between p-4 bg-slate-50/80 rounded-2xl border border-slate-200/50">
                                        <span className="text-sm font-bold text-slate-700">Antibiotics/Meds Taken?</span>
                                        <button
                                            type="button"
                                            onClick={() => setMetrics({ ...metrics, medicationTaken: !metrics.medicationTaken })}
                                            className={cn(
                                                "w-12 h-6 rounded-full transition-colors relative",
                                                metrics.medicationTaken ? "bg-emerald-500" : "bg-slate-300"
                                            )}
                                        >
                                            <motion.div
                                                animate={{ x: metrics.medicationTaken ? 26 : 2 }}
                                                className="absolute top-1 left-0 w-4 h-4 bg-white rounded-full shadow-sm"
                                            />
                                        </button>
                                    </div>

                                    <Select
                                        label="Systemic Fatigue"
                                        options={['Low', 'Medium', 'High']}
                                        value={metrics.fatigueLevel}
                                        onChange={val => setMetrics({ ...metrics, fatigueLevel: val as any })}
                                    />

                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-700 uppercase px-1">Describe New Sensations</label>
                                        <textarea
                                            placeholder="e.g. sharp pulses, localized heat..."
                                            value={metrics.newSymptoms}
                                            onChange={e => setMetrics({ ...metrics, newSymptoms: e.target.value })}
                                            className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20 h-24 text-sm text-slate-900 font-medium placeholder:text-slate-400"
                                        />
                                    </div>

                                    <Button type="submit" className="w-full py-5 text-lg shadow-xl shadow-blue-100 font-black">
                                        Conduct Protocol Analysis
                                    </Button>
                                </motion.form>
                            )}

                            {step === 'agent' && (
                                <motion.div
                                    key="agent"
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="space-y-8"
                                >
                                    <div className="flex gap-4 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                                        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                                        <p className="text-xs text-amber-800 font-medium leading-relaxed">
                                            The recovery engine detected a deviation from the expected post-appendectomy trajectory. Please answer these secondary protocol questions.
                                        </p>
                                    </div>

                                    {isFeverDetected && (
                                        <div className="space-y-4">
                                            <label className="text-sm font-black text-slate-800 tracking-tight">Is there any discharge or redness at the wound site?</label>
                                            <div className="grid grid-cols-2 gap-4">
                                                <button
                                                    onClick={() => setMetrics({ ...metrics, isWoundDischarge: true })}
                                                    className={cn("py-3 rounded-xl border-2 font-bold transition-all", metrics.isWoundDischarge ? "bg-blue-600 text-white border-blue-600" : "bg-white border-slate-100 text-slate-600 hover:border-blue-200")}
                                                >Yes</button>
                                                <button
                                                    onClick={() => setMetrics({ ...metrics, isWoundDischarge: false })}
                                                    className={cn("py-3 rounded-xl border-2 font-bold transition-all", !metrics.isWoundDischarge ? "bg-blue-600 text-white border-blue-600" : "bg-white border-slate-100 text-slate-600 hover:border-blue-200")}
                                                >No</button>
                                            </div>
                                        </div>
                                    )}

                                    {isPainRising && (
                                        <div className="space-y-4">
                                            <label className="text-sm font-black text-slate-800 tracking-tight">Is the pain localized or is it spreading to other areas?</label>
                                            <div className="grid grid-cols-2 gap-4">
                                                <button
                                                    onClick={() => setMetrics({ ...metrics, isPainSpreading: true })}
                                                    className={cn("py-3 rounded-xl border-2 font-bold transition-all", metrics.isPainSpreading ? "bg-blue-600 text-white border-blue-600" : "bg-white border-slate-100 text-slate-600 hover:border-blue-200")}
                                                >Spreading</button>
                                                <button
                                                    onClick={() => setMetrics({ ...metrics, isPainSpreading: false })}
                                                    className={cn("py-3 rounded-xl border-2 font-bold transition-all", !metrics.isPainSpreading ? "bg-blue-600 text-white border-blue-600" : "bg-white border-slate-100 text-slate-600 hover:border-blue-200")}
                                                >Localized Only</button>
                                            </div>
                                        </div>
                                    )}

                                    <Button onClick={finalizeAssessment} className="w-full py-5 text-lg shadow-xl shadow-blue-100 font-black">
                                        Finalize Clinical Scan
                                    </Button>
                                </motion.div>
                            )}

                            {step === 'result' && result && (
                                <motion.div
                                    key="result"
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="text-center pb-4"
                                >
                                    <div className="relative w-32 h-32 mx-auto mb-6">
                                        <svg className="w-full h-full transform -rotate-90">
                                            <circle cx="64" cy="64" r="56" fill="none" stroke="#f1f5f9" strokeWidth="10" />
                                            <motion.circle
                                                cx="64" cy="64" r="56" fill="none" stroke={result.level === 'High' ? "#ef4444" : result.level === 'Moderate' ? "#fbbf24" : "#10b981"} strokeWidth="10"
                                                strokeDasharray="351.8"
                                                initial={{ strokeDashoffset: 351.8 }}
                                                animate={{ strokeDashoffset: 351.8 - (351.8 * result.score) / 100 }}
                                                transition={{ duration: 1.5, ease: "easeOut" }}
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                                            <span className="text-4xl font-black text-slate-900 leading-none">{result.score}</span>
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Risk</span>
                                        </div>
                                    </div>

                                    <h3 className={cn(
                                        "text-2xl font-black mb-2 tracking-tight",
                                        result.level === 'High' ? "text-red-600" :
                                            result.level === 'Moderate' ? "text-amber-500" : "text-emerald-600"
                                    )}>
                                        {result.level} Clinical Risk Detected
                                    </h3>
                                    <p className="text-slate-500 mb-8 font-medium px-4">
                                        {result.level === 'High'
                                            ? "Critical protocol deviation. A clinical escalation has been automatically triggered."
                                            : "Recovery status within expected bounds. Continue standard post-op protocol."}
                                    </p>

                                    <div className="space-y-6 text-left">
                                        {/* SBAR Panel */}
                                        {result.sbar && (
                                            <div className="bg-slate-900 text-white rounded-[24px] p-6 shadow-2xl overflow-hidden relative group">
                                                <div className="flex items-center gap-2 mb-4">
                                                    <Clipboard className="w-4 h-4 text-blue-400" />
                                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-blue-400">Escalation Summary (SBAR)</h4>
                                                </div>
                                                <div className="space-y-3 font-mono text-xs">
                                                    <p><span className="text-blue-400 font-bold">S:</span> {result.sbar.situation}</p>
                                                    <p><span className="text-blue-400 font-bold">B:</span> {result.sbar.background}</p>
                                                    <p><span className="text-blue-400 font-bold">A:</span> {result.sbar.assessment}</p>
                                                    <p><span className="text-blue-400 font-bold">R:</span> {result.sbar.recommendation}</p>
                                                </div>
                                                <Activity className="absolute -bottom-6 -right-6 w-24 h-24 text-white/5 opacity-20 pointer-events-none" />
                                            </div>
                                        )}

                                        {/* Explainability Panel */}
                                        <div className="bg-slate-50 rounded-[24px] p-6 border border-slate-200">
                                            <h4 className="text-[10px] font-black text-slate-600 uppercase mb-4 tracking-widest flex items-center gap-2">
                                                <FileText className="w-4 h-4 text-slate-400" />
                                                Explainability Reasoning
                                            </h4>
                                            <div className="space-y-3">
                                                {result.explanations.map((exp, i) => (
                                                    <div key={i} className="flex gap-3 text-xs text-slate-700 bg-white/50 p-2 rounded-lg border border-slate-100 italic">
                                                        <span className="text-blue-600 font-bold shrink-0">➔</span>
                                                        <span className="font-medium leading-relaxed">{exp}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Agentic Recommendations */}
                                        <div className="bg-blue-50/50 rounded-[24px] p-6 border border-blue-100">
                                            <h4 className="text-[10px] font-black text-blue-600 uppercase mb-4 tracking-widest flex items-center gap-2">
                                                <Activity className="w-4 h-4" />
                                                Agentic Recommendations
                                            </h4>
                                            <div className="space-y-2">
                                                {result.suggestedActions.map((action, i) => (
                                                    <div key={i} className="flex items-center gap-2 text-xs font-black text-blue-900 bg-blue-100/30 p-2 rounded-xl">
                                                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
                                                        {action}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-8">
                                        <Button onClick={reset} className="w-full py-4 font-black uppercase tracking-widest text-sm text-white">
                                            Acknowledge & Sync Dashboard
                                        </Button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </GlassCard>
            </motion.div>
        </div>
    );
}
