'use client';

import { useAppState } from '@/lib/context';
import { GlassCard, Button } from '@/components/ui/base';
import {
    Activity, Calendar, Clock, AlertTriangle, ChevronRight,
    Layout, ClipboardList, BarChart3, Bell, Settings, LogOut,
    Heart, Thermometer, Droplets, CheckCircle2, Search, User, TrendingUp
} from 'lucide-react';
import { useState } from 'react';
import { CheckInModal } from '../check-in/CheckInModal';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { RiskMeter } from './RiskMeter';
import { RiskTrendChart } from './RiskTrendChart';

export default function PatientDashboard() {
    const { activePatient } = useAppState();
    const [isCheckInOpen, setIsCheckInOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('Dashboard');

    if (!activePatient) return null;

    const sidebarItems = [
        { name: 'Dashboard', icon: Layout },
        { name: 'Reports', icon: ClipboardList },
        { name: 'Alerts', icon: Bell, badge: 1 },
        { name: 'Analytics', icon: BarChart3 },
        { name: 'Settings', icon: Settings }
    ];

    const vitals = [
        { label: 'Heart Rate', val: '72', unit: 'bpm', icon: Heart, color: 'text-rose-500', bg: 'bg-rose-50', trend: 'Normal' },
        { label: 'Temperature', val: '98.6', unit: '°F', icon: Thermometer, color: 'text-amber-500', bg: 'bg-amber-50', trend: 'Stable' },
        { label: 'Blood Pressure', val: '120/80', unit: 'mmHg', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-50', trend: 'Optimal' },
        { label: 'Recovery Score', val: '85', unit: '%', icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50', trend: '+5%' }
    ];

    const medications = [
        { name: 'Aspirin (81mg)', time: '08:00 AM', status: 'Taken' },
        { name: 'Lisinopril (10mg)', time: '09:00 AM', status: 'Taken' },
        { name: 'Metoprolol (25mg)', time: '08:00 PM', status: 'Pending' }
    ];

    return (
        <div className="flex h-screen bg-[#f8fafc] overflow-hidden font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-100 flex flex-col shrink-0">
                <div className="p-6 pb-2">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <Activity className="text-white w-5 h-5" />
                        </div>
                        <span className="font-extrabold text-lg text-slate-800 tracking-tighter">CareBridge Pro</span>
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
                                <div className="bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                    {item.badge}
                                </div>
                            )}
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-50">
                    <Link href="/" className="w-full flex items-center gap-3 px-4 py-2 text-sm font-medium text-slate-400 hover:text-red-500 transition-colors">
                        <LogOut className="w-4 h-4" /> Sign Out
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top bar */}
                <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 shrink-0 relative z-10">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input
                                placeholder="Search records..."
                                className="bg-slate-100 border border-slate-200 rounded-full pl-12 pr-6 py-2.5 text-xs w-64 focus:ring-2 focus:ring-blue-100 outline-none placeholder:text-slate-500 text-slate-800"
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
                                <p className="text-xs font-bold text-slate-800">{activePatient.name}</p>
                                <p className="text-[10px] text-slate-500 uppercase font-black">Patient</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-400">
                                {activePatient.name.split(' ').map(n => n[0]).join('')}
                            </div>
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-8 space-y-8 bg-[#fdfdfd]">
                    {/* Welcome Banner */}
                    <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-blue-600 to-blue-500 p-8 text-white shadow-xl shadow-blue-100">
                        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                            <div className="space-y-4">
                                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/10">
                                    Great Progress!
                                </div>
                                <h2 className="text-3xl font-black">Welcome back, {activePatient.name.split(' ')[0]}! 👋</h2>
                                <p className="text-blue-50 max-w-md leading-relaxed opacity-90">Your recovery is on track. You've completed 7 days since discharge with a stable risk profile.</p>
                                <Button onClick={() => setIsCheckInOpen(true)} className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-xl flex items-center gap-2 group shadow-lg">
                                    Complete Daily Check-in <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </div>
                            <div className="relative w-32 h-32">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle cx="64" cy="64" r="56" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                                    <circle cx="64" cy="64" r="56" fill="none" stroke="#fff" strokeWidth="8" strokeDasharray="351.8" strokeDashoffset="52.7" strokeLinecap="round" />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-2xl font-black">85</span>
                                    <span className="text-[8px] font-black uppercase text-white">Score</span>
                                </div>
                            </div>
                        </div>
                        {/* Decorative Background Circles */}
                        <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/5 rounded-full" />
                        <div className="absolute -bottom-12 left-1/2 w-48 h-48 bg-white/5 rounded-full" />
                    </div>

                    {/* Vitals Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {vitals.map((v, i) => (
                            <GlassCard key={i} className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", v.bg)}>
                                        <v.icon className={cn("w-5 h-5", v.color)} />
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-600 tracking-widest uppercase">{v.label}</span>
                                </div>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-2xl font-black text-slate-800">{v.val}</span>
                                    <span className="text-xs font-bold text-slate-500">{v.unit}</span>
                                </div>
                                <div className="mt-4 flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                    <span className="text-[10px] font-bold text-emerald-500 uppercase">{v.trend}</span>
                                </div>
                            </GlassCard>
                        ))}
                    </div>

                    {/* Risk Section Grid */}
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Risk Meter Card */}
                        <GlassCard className="p-8">
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="font-bold text-slate-800 text-sm">Real-time Risk</h3>
                                <span className="text-[10px] font-black uppercase text-blue-600 bg-blue-50 px-2 py-0.5 rounded">AI Active</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <RiskMeter score={activePatient.history[activePatient.history.length - 1]?.score || 28} />
                                <div className="mt-8 grid grid-cols-2 gap-4 w-full">
                                    <div className="bg-slate-100 p-4 rounded-2xl border border-slate-200">
                                        <p className="text-[8px] font-black text-slate-500 uppercase mb-1">Status</p>
                                        <p className="text-xs font-black text-emerald-600">Low Risk</p>
                                    </div>
                                    <div className="bg-slate-100 p-4 rounded-2xl border border-slate-200">
                                        <p className="text-[8px] font-black text-slate-500 uppercase mb-1">Baseline</p>
                                        <p className="text-xs font-black text-slate-700">28 Score</p>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>

                        {/* Trend Chart Card */}
                        <GlassCard className="lg:col-span-2 p-8">
                            <div className="flex justify-between items-center mb-8">
                                <div>
                                    <h3 className="font-bold text-slate-800 text-sm italic">Risk Evolution Graph</h3>
                                    <p className="text-[10px] text-slate-500 uppercase font-black mt-1">Multi-factor Visual Progression</p>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="bg-slate-900 rounded-2xl px-6 py-3 text-white shadow-lg border border-white/10 relative overflow-hidden">
                                        <p className="text-[8px] font-black uppercase text-blue-400 mb-0.5 relative z-10">Readmission Risk Index</p>
                                        <p className="text-xl font-black relative z-10">
                                            {Math.round(activePatient.readmissionRisk)}%
                                        </p>
                                        <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-blue-600/20 to-transparent" />
                                    </div>
                                </div>
                            </div>
                            <div className="h-64">
                                <RiskTrendChart history={activePatient.history} />
                            </div>
                        </GlassCard>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">
                        {/* Medications */}
                        <GlassCard className="p-8">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold text-slate-800 text-sm">Today's Medications</h3>
                                <Button variant="ghost" className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:bg-blue-50 px-2 py-1 rounded-md transition-all">View Full Schedule</Button>
                            </div>
                            <div className="space-y-4">
                                {medications.map((m, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl group hover:border-blue-200 transition-all">
                                        <div className="flex items-center gap-4">
                                            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center transition-colors", m.status === 'Taken' ? "bg-emerald-50 text-emerald-500" : "bg-blue-50 text-blue-500")}>
                                                <Droplets className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-700">{m.name}</p>
                                                <p className="text-[10px] text-slate-500 font-bold uppercase">{m.time}</p>
                                            </div>
                                        </div>
                                        {m.status === 'Taken' ? (
                                            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">
                                                <CheckCircle2 className="w-3 h-3" /> Taken
                                            </div>
                                        ) : (
                                            <button className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-[10px] font-black uppercase tracking-tighter hover:bg-blue-700 transition-colors">
                                                Take Now
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </GlassCard>

                        {/* Follow-up / Notes */}
                        <div className="space-y-8">
                            <GlassCard className="p-8 border-l-4 border-l-blue-500">
                                <h3 className="font-black text-slate-800 text-sm mb-4 uppercase tracking-widest">Next Follow-up</h3>
                                <div className="flex items-center gap-6">
                                    <div className="w-14 h-14 bg-blue-50 rounded-2xl flex flex-col items-center justify-center shrink-0 border border-blue-100">
                                        <span className="text-blue-600 font-black text-lg">24</span>
                                        <span className="text-[8px] font-black text-blue-500 uppercase">Feb</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-700">Virtual Check-in with Dr. Haris</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <Clock className="w-3 h-3 text-slate-300" />
                                            <p className="text-[10px] text-slate-500 font-bold">10:30 AM (ET)</p>
                                        </div>
                                    </div>
                                    <ChevronRight className="ml-auto w-5 h-5 text-slate-200" />
                                </div>
                            </GlassCard>

                            <div className="bg-amber-50 rounded-[32px] p-8 border border-amber-100 relative overflow-hidden group">
                                <div className="relative z-10 flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-amber-200/50 flex items-center justify-center shrink-0">
                                        <AlertTriangle className="w-5 h-5 text-amber-700" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-amber-900 text-sm mb-2">Recovery Reminder</h4>
                                        <p className="text-xs text-amber-700/80 leading-relaxed font-medium">Keep your activity level low today. A medium fatigue level was detected in your last scan.</p>
                                    </div>
                                </div>
                                {/* Decorative background icon */}
                                <Activity className="absolute -bottom-4 -right-4 w-24 h-24 text-amber-200/20" />
                            </div>
                        </div>
                    </div>
                </main>
            </div>

            <CheckInModal isOpen={isCheckInOpen} onClose={() => setIsCheckInOpen(false)} />
        </div>
    );
}
