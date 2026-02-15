'use client';

import { useAppState } from '@/lib/context';
import { GlassCard, Button } from '@/components/ui/base';
import {
    Activity, Users, AlertCircle, BarChart3, ClipboardList,
    Settings, LogOut, Search, Bell, User, TrendingUp, TrendingDown,
    Clock, Filter, ChevronRight, Layout, PieChart, Clipboard, CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Pie, PieChart as RePieChart } from 'recharts';
import { cn } from '@/lib/utils';

export default function DoctorDashboard() {
    const { patients } = useAppState();
    const [activeTab, setActiveTab] = useState('Dashboard');
    const [filter, setFilter] = useState('All');
    const [selectedPatient, setSelectedPatient] = useState<any>(null);

    // Merge static demo patients with real app state patients
    const staticPatients = [
        {
            id: 's1',
            name: 'Saira Khan',
            diagnostics: 'Post-cardiac surgery',
            history: [{
                score: 72,
                level: 'High',
                date: '2026-02-14',
                explanations: ['Acute hemodynamic instability', 'Persistent tachycardia'],
                metrics: { temperature: 101.2, painLevel: 8, medicationTaken: false, fatigueLevel: 'High', newSymptoms: 'Chest tightness' },
                sbar: {
                    situation: 'Escalating tachy-arrhythmia and chest pain.',
                    background: 'Post-CABG Day 3.',
                    assessment: 'Potential early-stage pericarditis or ischemia.',
                    recommendation: 'Immediate EKG and Cardiology consult.'
                },
                suggestedActions: ['Order Stat EKG', 'Start IV Beta-Blockers', 'Telemetry Monitoring']
            }]
        },
        {
            id: 's2',
            name: 'Kamran Akmal',
            diagnostics: 'Hip replacement',
            history: [{
                score: 45,
                level: 'Moderate',
                date: '2026-02-14',
                explanations: ['Sub-optimal mobility', 'Localized edema'],
                metrics: { temperature: 99.1, painLevel: 5, medicationTaken: true, fatigueLevel: 'Medium', newSymptoms: 'Swelling' },
                suggestedActions: ['Increase Physical Therapy', 'Monitor for DVT', 'Adjust NSAIDs']
            }]
        },
        {
            id: 's3',
            name: 'Ayesha Bibi',
            diagnostics: 'Appendectomy',
            history: [{
                score: 18,
                level: 'Low',
                date: '2026-02-14',
                explanations: ['Recovery within standard trajectory'],
                metrics: { temperature: 98.4, painLevel: 2, medicationTaken: true, fatigueLevel: 'Low', newSymptoms: '' },
                suggestedActions: ['Continue current protocol', 'Wound check in 48h']
            }]
        }
    ];

    const allPatients = [...patients, ...staticPatients].map(p => {
        const lastEntry = p.history[p.history.length - 1];
        const prevEntry = p.history.length > 1 ? p.history[p.history.length - 2] : null;
        return {
            ...p,
            score: lastEntry?.score || 0,
            level: lastEntry?.level || 'Low',
            trend: !prevEntry ? 'stable' : lastEntry.score > prevEntry.score ? 'up' : 'down',
            time: 'Active Now'
        };
    });

    const sidebarItems = [
        { name: 'Dashboard', icon: Layout },
        { name: 'Patients', icon: Users, badge: allPatients.length },
        { name: 'Alerts', icon: Bell, badge: allPatients.filter(p => p.level === 'High').length },
        { name: 'Analytics', icon: BarChart3 },
        { name: 'Reports', icon: ClipboardList },
    ];

    const stats = [
        { label: 'Total Patients', val: allPatients.length.toString(), icon: Users, color: 'text-blue-500', bg: 'bg-blue-50', sub: '+1 this week' },
        { label: 'Active Alerts', val: allPatients.filter(p => p.level === 'High').length.toString(), icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50', sub: 'Action Required' },
        { label: 'Avg Risk Score', val: Math.round(allPatients.reduce((acc, p) => acc + p.score, 0) / allPatients.length).toString(), icon: TrendingUp, color: 'text-amber-500', bg: 'bg-amber-50', sub: 'Monitoring Active' },
        { label: 'System Status', val: 'Online', icon: Activity, color: 'text-emerald-500', bg: 'bg-emerald-50', sub: 'Protocol Engine Active' }
    ];

    const weeklyData = [
        { day: 'Mon', alerts: 4 }, { day: 'Tue', alerts: 7 }, { day: 'Wed', alerts: 5 }, { day: 'Thu', alerts: 9 }, { day: 'Fri', alerts: 6 }, { day: 'Sat', alerts: 3 }, { day: 'Sun', alerts: 4 },
    ];

    const riskPool = [
        { name: 'Low Risk', value: allPatients.filter(p => p.level === 'Low').length, color: '#10b981' },
        { name: 'Moderate Risk', value: allPatients.filter(p => p.level === 'Moderate').length, color: '#f59e0b' },
        { name: 'High Risk', value: allPatients.filter(p => p.level === 'High').length, color: '#ef4444' },
    ];

    const filteredPatients = allPatients.filter(p => filter === 'All' || p.level === filter);

    return (
        <div className="flex h-screen bg-[#f8fafc] overflow-hidden font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-100 flex flex-col shrink-0">
                <div className="p-6 pb-2">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <Activity className="text-white w-5 h-5" />
                        </div>
                        <span className="font-extrabold text-lg text-slate-800 tracking-tighter">CareBridge Pro <span className="text-[8px] font-black uppercase text-blue-600 ml-1">Portal</span></span>
                    </div>
                </div>

                <nav className="flex-1 px-4 py-8 space-y-1">
                    {sidebarItems.map((item) => (
                        <button
                            key={item.name}
                            onClick={() => setActiveTab(item.name)}
                            className={cn(
                                "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all font-medium text-sm text-left group",
                                activeTab === item.name
                                    ? "bg-blue-50 text-blue-600 shadow-sm"
                                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <item.icon className={cn("w-4 h-4", activeTab === item.name ? "text-blue-600" : "text-slate-500 group-hover:text-slate-700")} />
                                {item.name}
                            </div>
                            {item.badge && (
                                <div className={cn(
                                    "px-2 py-0.5 rounded-full text-[10px] font-bold",
                                    item.name === 'Alerts' ? "bg-red-100 text-red-600" : "bg-slate-100 text-slate-600"
                                )}>
                                    {item.badge}
                                </div>
                            )}
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-50">
                    <button className="w-full flex items-center gap-3 px-4 py-2 text-sm font-black text-slate-400 hover:text-red-500 transition-colors uppercase tracking-widest">
                        <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top bar */}
                <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-8 shrink-0 z-10">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input
                                placeholder="Search patients or alerts..."
                                className="bg-slate-100 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-xs w-64 focus:ring-2 focus:ring-blue-100 outline-none placeholder:text-slate-500 text-slate-800 font-medium"
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
                            <Bell className="w-5 h-5 text-slate-500 hover:text-slate-700" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                        </button>
                        <div className="flex items-center gap-3 border-l border-slate-100 pl-6">
                            <div className="text-right">
                                <p className="text-xs font-bold text-slate-800">Dr. Ahmad Khan</p>
                                <p className="text-[10px] text-slate-500 uppercase font-black">Chief Surgeon</p>
                            </div>
                            <div className="w-9 h-9 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center font-bold text-blue-600">
                                AK
                            </div>
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-8 space-y-8 bg-[#fdfdfd]">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map((s, i) => (
                            <GlassCard key={i} className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", s.bg)}>
                                        <s.icon className={cn("w-5 h-5", s.color)} />
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{s.label}</p>
                                        <p className="text-2xl font-black text-slate-800">{s.val}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1">
                                    <span className="text-[10px] font-bold text-slate-500 uppercase">{s.sub}</span>
                                </div>
                            </GlassCard>
                        ))}
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Weekly Activity */}
                        <GlassCard className="lg:col-span-2 p-8">
                            <div className="flex justify-between items-center mb-8">
                                <div>
                                    <h3 className="font-bold text-slate-800 text-sm">Patient Alert Trends</h3>
                                    <p className="text-[10px] text-slate-400 uppercase font-black mt-1">Escalations per day</p>
                                </div>
                            </div>
                            <div className="h-48">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={weeklyData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 800 }} />
                                        <YAxis hide domain={[0, 10]} />
                                        <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px', fontWeight: 'bold' }} />
                                        <Bar dataKey="alerts" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={32} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </GlassCard>

                        {/* Risk Distribution */}
                        <GlassCard className="p-8">
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="font-bold text-slate-800 text-sm">Risk Distribution</h3>
                            </div>
                            <div className="h-48 relative">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RePieChart>
                                        <Pie data={riskPool} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                            {riskPool.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </RePieChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                    <span className="text-2xl font-black text-slate-800">{allPatients.length}</span>
                                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Total</span>
                                </div>
                            </div>
                            <div className="mt-4 space-y-2">
                                {riskPool.map((r, i) => (
                                    <div key={i} className="flex items-center justify-between text-[10px] font-black uppercase tracking-tighter">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: r.color }} />
                                            <span className="text-slate-600">{r.name}</span>
                                        </div>
                                        <span className="text-slate-800">{r.value} Patients</span>
                                    </div>
                                ))}
                            </div>
                        </GlassCard>
                    </div>

                    {/* Patient Table */}
                    <GlassCard className="overflow-hidden">
                        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                            <h3 className="font-black text-slate-800 text-sm uppercase tracking-widest">Protocol Monitoring Table</h3>
                            <div className="flex gap-2">
                                {['All', 'High', 'Moderate', 'Low'].map(f => (
                                    <button
                                        key={f}
                                        onClick={() => setFilter(f)}
                                        className={cn(
                                            "px-4 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all tracking-tighter",
                                            filter === f ? "bg-slate-900 text-white shadow-lg" : "bg-slate-50 text-slate-400 hover:bg-slate-100"
                                        )}
                                    >
                                        {f}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    <tr>
                                        <th className="px-8 py-4">Patient Profile</th>
                                        <th className="px-8 py-4">Clinical Protocol</th>
                                        <th className="px-8 py-4">Risk Status</th>
                                        <th className="px-8 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {filteredPatients.map((p, i) => (
                                        <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400 text-xs border border-slate-200">
                                                        {p.name.split(' ').map((n: string) => n[0]).join('')}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-black text-slate-800">{p.name}</p>
                                                        <p className="text-[10px] font-bold text-slate-500">ID: CARE-{p.id}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-5">
                                                <p className="text-xs font-black text-slate-700">{p.diagnostics}</p>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <Clock className="w-3 h-3 text-slate-300" />
                                                    <p className="text-[10px] font-bold text-slate-400">Day {p.history.length || 0} Post-Op</p>
                                                </div>
                                            </td>
                                            <td className="px-8 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className={cn(
                                                        "px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter",
                                                        p.level === 'High' ? "bg-red-50 text-red-600" : p.level === 'Moderate' ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"
                                                    )}>
                                                        {p.level} Risk
                                                    </div>
                                                    {p.trend === 'up' ? <TrendingUp className="w-4 h-4 text-red-500" /> : <TrendingDown className="w-4 h-4 text-emerald-500" />}
                                                </div>
                                            </td>
                                            <td className="px-8 py-5 text-right">
                                                <Button
                                                    variant="secondary"
                                                    className="px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-blue-600 hover:bg-blue-600 hover:text-white border-blue-50 transition-all shadow-sm"
                                                    onClick={() => setSelectedPatient(p)}
                                                >
                                                    Clinical Review
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </GlassCard>
                </main>
            </div>

            <PatientDetailsModal patient={selectedPatient} onClose={() => setSelectedPatient(null)} />
        </div>
    );
}

function PatientDetailsModal({ patient, onClose }: { patient: any; onClose: () => void }) {
    if (!patient || !patient.history || patient.history.length === 0) return null;
    const lastEntry = patient.history[patient.history.length - 1];

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={onClose}
                className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
            />
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="relative w-full max-w-2xl bg-white rounded-[40px] overflow-hidden shadow-2xl border border-white/20"
            >
                <div className="bg-slate-900 p-8 text-white relative overflow-hidden">
                    <div className="relative z-10 flex justify-between items-start">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-2xl font-black">
                                {patient.name.split(' ').map((n: string) => n[0]).join('')}
                            </div>
                            <div>
                                <h2 className="text-2xl font-black tracking-tighter">{patient.name}</h2>
                                <p className="text-blue-400 text-xs font-black uppercase tracking-widest">{patient.diagnostics}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className={cn("inline-block px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-2", patient.level === 'High' ? "bg-red-500/20 text-red-400" : "bg-emerald-500/20 text-emerald-400")}>
                                {patient.level} Risk
                            </div>
                            <p className="text-slate-400 text-xs font-bold">Protocol Day {patient.history.length}</p>
                        </div>
                    </div>
                    <Activity className="absolute -bottom-10 -right-10 w-48 h-48 opacity-10 text-white pointer-events-none" />
                </div>

                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 bg-[#fdfdfd] max-h-[70vh] overflow-y-auto custom-scrollbar">
                    <div className="space-y-6">
                        {/* Clinical Status */}
                        <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                            <div className="flex justify-between items-end">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Protocol Score</p>
                                    <p className={cn("text-4xl font-black", patient.score >= 70 ? "text-red-600" : "text-emerald-600")}>{patient.score}</p>
                                </div>
                                <div className="text-right space-y-1">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Trend</p>
                                    <p className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center justify-end gap-1">
                                        {patient.trend === 'up' ? <><TrendingUp className="w-4 h-4 text-red-500" /> Deteriorating</> : <><TrendingDown className="w-4 h-4 text-emerald-500" /> Improving</>}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Explainability Panel */}
                        <div className="space-y-4">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <AlertCircle className="w-4 h-4 text-slate-300" /> Reasoning
                            </h4>
                            <div className="space-y-2">
                                {lastEntry.explanations?.map((exp: string, i: number) => (
                                    <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-[11px] text-slate-700 font-medium leading-relaxed flex gap-2">
                                        <span className="text-blue-600 font-bold shrink-0">➔</span>
                                        {exp}
                                    </div>
                                )) || <p className="text-xs italic text-slate-400">No explanations available.</p>}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {/* SBAR Generation */}
                        {lastEntry.sbar && (
                            <div className="space-y-4">
                                <h4 className="text-[10px] font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                                    <Clipboard className="w-4 h-4 text-blue-600" /> SBAR CLINICAL SUMMARY
                                </h4>
                                <div className="p-5 bg-slate-900 text-white rounded-[24px] shadow-xl text-[11px] font-mono leading-relaxed space-y-3 relative overflow-hidden">
                                    <p><span className="text-blue-400 font-bold">S:</span> {lastEntry.sbar.situation}</p>
                                    <p><span className="text-blue-400 font-bold">B:</span> {lastEntry.sbar.background}</p>
                                    <p><span className="text-blue-400 font-bold">A:</span> {lastEntry.sbar.assessment}</p>
                                    <p><span className="text-blue-400 font-bold">R:</span> {lastEntry.sbar.recommendation}</p>
                                    <Activity className="absolute -bottom-6 -right-6 w-24 h-24 opacity-5 pointer-events-none" />
                                </div>
                            </div>
                        )}

                        {lastEntry.metrics && (
                            <div className="space-y-4">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Protocol Metrics</h4>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { label: 'Temperature', val: `${lastEntry.metrics.temperature}°F` },
                                        { label: 'Pain Level', val: `${lastEntry.metrics.painLevel}/10` },
                                        { label: 'Medication', val: lastEntry.metrics.medicationTaken ? 'Adherent' : 'Non-compliant' },
                                        { label: 'Fatigue', val: lastEntry.metrics.fatigueLevel },
                                    ].map((item, i) => (
                                        <div key={i} className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
                                            <p className="text-[9px] font-black text-slate-400 uppercase">{item.label}</p>
                                            <p className="text-sm font-black text-slate-800">{item.val}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Agentic Actions */}
                        {lastEntry.suggestedActions?.length > 0 && (
                            <div className="space-y-4 pt-4 border-t border-slate-100">
                                <h4 className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Agentic Recommended Interventions</h4>
                                <div className="space-y-2">
                                    {lastEntry.suggestedActions.map((action: string, i: number) => (
                                        <div key={i} className="flex items-center gap-2 text-xs font-black text-blue-800 bg-blue-50 p-2.5 rounded-xl border border-blue-100/50">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
                                            {action}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="p-8 bg-white border-t border-slate-50 flex gap-4">
                    <Button className="flex-1 bg-blue-600 hover:bg-blue-700 py-4 shadow-xl shadow-blue-100 font-black uppercase text-xs tracking-widest">Schedule Intervention</Button>
                    <Button variant="secondary" className="flex-1 py-4 font-black uppercase text-xs tracking-widest hover:bg-slate-50 transition-all" onClick={onClose}>Close Review</Button>
                </div>
            </motion.div>
        </div>
    );
}
