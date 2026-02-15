'use client';

import { motion } from 'framer-motion';
import {
    Activity, ShieldCheck, HeartPulse, Stethoscope, ArrowRight,
    ExternalLink, CheckCircle2, AlertTriangle, Clock, TrendingUp,
    Brain, Zap, Layout, FileText, Smartphone, Users, Heart,
    Target, Clipboard
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { GlassCard, Button } from '@/components/ui/base';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-100 font-sans">
            {/* Navbar */}
            <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
                            <Activity className="text-white w-5 h-5" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-slate-900">CareBridge Pro</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-500">
                        <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
                        <a href="#works" className="hover:text-blue-600 transition-colors">How It Works</a>
                        <a href="#impact" className="hover:text-blue-600 transition-colors">Impact</a>
                        <Link href="/dashboard" className="text-blue-600 hover:text-blue-700">Patient Login</Link>
                        <Link href="/doctor">
                            <Button className="px-5 py-2 text-sm bg-blue-600 text-white rounded-lg">Doctor Login</Button>
                        </Link>
                    </div>
                </div>
            </nav>

            <main className="pt-24">
                {/* Hero Section */}
                <section className="container mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2 space-y-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-wider border border-blue-100">
                            <Zap className="w-3 h-3" />
                            AI-Powered Healthcare Monitoring
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1]">
                            Smarter Recovery.<br />
                            <span className="text-blue-600">Safer Patients.</span>
                        </h1>
                        <p className="text-lg text-slate-500 max-w-xl leading-relaxed">
                            AI-powered post-discharge monitoring that detects risk before complications happen. Empowering healthcare providers with intelligent insights for better patient outcomes.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/dashboard">
                                <Button className="px-8 py-4 bg-blue-600 text-white rounded-xl flex items-center gap-2">
                                    Get Started <ArrowRight className="w-4 h-4" />
                                </Button>
                            </Link>
                            <Link href="/dashboard">
                                <Button variant="secondary" className="px-8 py-4 text-blue-600 rounded-xl border border-blue-100">
                                    View Demo
                                </Button>
                            </Link>
                        </div>
                        <div className="flex gap-12 pt-8">
                            {[
                                { label: '85%', sub: 'Risk Detection' },
                                { label: '42%', sub: 'Fewer Readmissions' },
                                { label: '10k+', sub: 'Patients Monitored' }
                            ].map((stat, i) => (
                                <div key={i}>
                                    <p className="text-3xl font-black text-blue-600">{stat.label}</p>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">{stat.sub}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:w-1/2 relative">
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="relative z-10 bg-white p-8 rounded-[40px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-slate-100"
                        >
                            <div className="flex justify-between items-start mb-8">
                                <div>
                                    <h4 className="font-bold text-slate-900">Patient Overview</h4>
                                    <p className="text-xs text-slate-400">Real-time monitoring</p>
                                </div>
                                <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1">
                                    <CheckCircle2 className="w-3 h-3" /> All Clear
                                </div>
                            </div>
                            <div className="flex items-center gap-6 mb-8">
                                <div className="relative w-24 h-24">
                                    <svg className="w-full h-full transform -rotate-90">
                                        <circle cx="48" cy="48" r="40" fill="none" stroke="#f1f5f9" strokeWidth="6" />
                                        <circle cx="48" cy="48" r="40" fill="none" stroke="#10b981" strokeWidth="6" strokeDasharray="251.2" strokeDashoffset="180" strokeLinecap="round" />
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center font-bold text-2xl text-slate-800">28</div>
                                </div>
                                <div>
                                    <p className="font-black text-slate-900">Low Risk</p>
                                    <p className="text-xs text-slate-400">Recovery on track</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full w-2/3 bg-emerald-500 rounded-full" />
                                </div>
                                <div className="flex justify-between text-[10px] font-bold text-slate-400">
                                    <span>Recovery Progress</span>
                                    <span>Day 7/14</span>
                                </div>
                            </div>
                        </motion.div>
                        {/* Decorative Background Glows */}
                        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-100 rounded-full blur-[100px] -z-10" />
                        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-emerald-100 rounded-full blur-[100px] -z-10" />
                    </div>
                </section>

                {/* The Hidden Risk Section */}
                <section className="bg-[#f8fafc] py-24">
                    <div className="container mx-auto px-6 text-center">
                        <h2 className="text-3xl font-black text-slate-900 mb-4">The Hidden Risk After Hospital Discharge</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto mb-16">
                            Post-discharge complications lead to preventable readmissions and serious health risks
                        </p>
                        <div className="grid md:grid-cols-3 gap-8 text-left">
                            {[
                                { icon: AlertTriangle, val: '20%', label: 'High Readmission Rates', color: 'text-red-500', bg: 'bg-red-50', desc: '1 in 5 patients are readmitted within 30 days due to complications that could have been detected earlier.' },
                                { icon: Users, val: '50%', label: 'Medication Non-Adherence', color: 'text-amber-500', bg: 'bg-amber-50', desc: 'Half of discharged patients don’t follow their medication plans, leading to preventable complications.' },
                                { icon: Clock, val: '72hrs', label: 'Late Detection Window', color: 'text-blue-500', bg: 'bg-blue-50', desc: 'Critical complications often go undetected for days, missing the optimal intervention window.' }
                            ].map((item, i) => (
                                <GlassCard key={i} className="p-8">
                                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-6", item.bg)}>
                                        <item.icon className={cn("w-6 h-6", item.color)} />
                                    </div>
                                    <p className={cn("text-3xl font-black mb-2", item.color)}>{item.val}</p>
                                    <p className="font-bold text-slate-900 mb-4">{item.label}</p>
                                    <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                                </GlassCard>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Meet CareBridge Pro */}
                <section className="py-24" id="features">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-black text-slate-900 mb-4">Meet CareBridge Pro</h2>
                            <p className="text-slate-500">AI-powered intelligence that bridges the gap between hospital and home</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8 relative">
                            {[
                                { icon: Brain, title: 'Intelligent Risk Scoring', desc: 'Advanced AI analyzes patient data to calculate personalized risk scores in real-time.', color: 'text-blue-600', bg: 'bg-blue-50' },
                                { icon: TrendingUp, title: 'Trend Detection Engine', desc: 'Identifies subtle patterns and deteriorating trends before they become critical.', color: 'text-teal-600', bg: 'bg-teal-50' },
                                { icon: Smartphone, title: 'Smart Escalation System', desc: 'Automatically alerts healthcare providers when intervention is needed.', color: 'text-emerald-600', bg: 'bg-emerald-50' }
                            ].map((feat, i) => (
                                <GlassCard key={i} className="p-8 group hover:border-blue-200 transition-all">
                                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform", feat.bg)}>
                                        <feat.icon className={cn("w-7 h-7", feat.color)} />
                                    </div>
                                    <h4 className="text-xl font-bold text-slate-900 mb-4">{feat.title}</h4>
                                    <p className="text-slate-500 leading-relaxed text-sm">{feat.desc}</p>
                                </GlassCard>
                            ))}
                            {/* Connecting Dotted Line */}
                            <div className="hidden lg:block absolute top-[100px] left-1/4 right-1/4 h-[2px] border-t-2 border-dashed border-slate-100 -z-10" />
                        </div>
                    </div>
                </section>

                {/* How It Works Section */}
                <section className="bg-slate-50 py-24 overflow-hidden" id="works">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-20">
                            <h2 className="text-3xl font-black text-slate-900 mb-4">How It Works</h2>
                            <p className="text-slate-500">A seamless five-step process for safer recovery</p>
                        </div>

                        <div className="relative flex flex-col md:flex-row justify-between gap-8 md:gap-0">
                            {[
                                { id: '01', title: 'Patient Daily Check-in', icon: Smartphone },
                                { id: '02', title: 'AI Risk Evaluation', icon: Brain },
                                { id: '03', title: 'Trend Analysis', icon: TrendingUp },
                                { id: '04', title: 'Smart Follow-up Planning', icon: Clock },
                                { id: '05', title: 'Escalation to Doctor', icon: Stethoscope }
                            ].map((step, i) => (
                                <div key={i} className="relative z-10 flex flex-col items-center flex-1 text-center px-4">
                                    <div className="w-12 h-12 rounded-full border-2 border-blue-600 font-bold text-blue-600 flex items-center justify-center mb-6 bg-white">
                                        {step.id}
                                    </div>
                                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-200">
                                        <step.icon className="text-white w-8 h-8" />
                                    </div>
                                    <h5 className="font-bold text-slate-900 text-sm max-w-[120px]">{step.title}</h5>
                                    {i < 4 && (
                                        <ArrowRight className="hidden md:block absolute top-6 -right-3 text-slate-200 w-6 h-6" />
                                    )}
                                </div>
                            ))}
                            {/* Horizontal Bar */}
                            <div className="hidden md:block absolute top-6 left-12 right-12 h-[2px] bg-slate-200 -z-0" />
                        </div>
                    </div>
                </section>

                {/* Features Grid */}
                <section className="py-24">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-black text-slate-900 mb-4">Powerful Features for Better Outcomes</h2>
                            <p className="text-slate-500">Comprehensive tools designed for healthcare excellence</p>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                { icon: Activity, title: 'Dynamic Risk Meter', desc: 'Visual risk gauge updates in real-time based on patient data and AI analysis.' },
                                { icon: TrendingUp, title: 'Recovery Trend Visualization', desc: 'Interactive charts show recovery progress and identify concerning patterns.' },
                                { icon: FileText, title: 'AI Explainability Panel', desc: 'Transparent AI reasoning shows why risk scores change and what factors matter.' },
                                { icon: Layout, title: 'Doctor Dashboard', desc: 'Centralized view of all patients with priority sorting and risk indicators.' },
                                { icon: Clock, title: 'Smart Follow-up Scheduler', desc: 'AI-powered scheduling adapts frequency based on risk level and recovery trajectory.' },
                                { icon: FileText, title: 'Clinical Summary Generator', desc: 'One-click reports with comprehensive patient data and AI insights.' }
                            ].map((f, i) => (
                                <div key={i} className="p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-all group">
                                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                                        <f.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                                    </div>
                                    <h4 className="font-bold text-slate-900 mb-2">{f.title}</h4>
                                    <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SDG Impact Section */}
                <section className="bg-slate-50 py-24" id="impact">
                    <div className="container mx-auto px-6">
                        <div className="flex flex-col items-center mb-16">
                            <div className="bg-red-500 text-white px-4 py-1.5 rounded-full flex items-center gap-2 text-xs font-bold mb-8">
                                <Activity className="w-4 h-4" /> Aligned with UN SDG 3
                            </div>
                            <h2 className="text-3xl font-black text-slate-900 text-center mb-4">Sustainable Development Goals Impact</h2>
                            <p className="text-slate-500 text-center">Contributing to Good Health & Well-Being for all</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-8 mb-12">
                            <div className="bg-rose-50 border border-rose-100 p-8 rounded-3xl flex gap-6">
                                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-rose-100">
                                    <HeartPulse className="text-rose-500 w-10 h-10" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-slate-900 mb-2">SDG 3: Good Health & Well-Being</h4>
                                    <p className="text-sm text-slate-500 leading-relaxed">Ensure healthy lives and promote well-being for all at all ages through innovative technology that improves healthcare access and quality.</p>
                                </div>
                            </div>
                            <div className="bg-sky-50 border border-sky-100 p-8 rounded-3xl flex gap-6">
                                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-sky-100">
                                    <Zap className="text-sky-500 w-10 h-10" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-slate-900 mb-2">Our Contribution</h4>
                                    <p className="text-sm text-slate-500 leading-relaxed">Leveraging AI to reduce healthcare inequalities, prevent readmissions, and ensure continuous care for vulnerable populations.</p>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                { icon: TrendingUp, val: '42%', label: 'Reduction in Readmissions', desc: 'Early intervention prevents complications' },
                                { icon: Target, val: '85%', label: 'Early Detection Rate', desc: 'AI catches risks before they escalate' },
                                { icon: Clipboard, val: '78%', label: 'Medication Adherence', desc: 'Smart reminders improve compliance' }
                            ].map((stat, i) => (
                                <GlassCard key={i} className="p-8 text-center bg-white border-transparent">
                                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <stat.icon className="text-blue-600 w-6 h-6" />
                                    </div>
                                    <p className="text-3xl font-black text-slate-900 mb-1">{stat.val}</p>
                                    <p className="font-bold text-slate-800 text-sm mb-2">{stat.label}</p>
                                    <p className="text-xs text-slate-400">{stat.desc}</p>
                                </GlassCard>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Call to Action Footer */}
                <section className="bg-blue-600 py-24 text-white overflow-hidden relative">
                    <div className="container mx-auto px-6 text-center relative z-10">
                        <h2 className="text-4xl md:text-5xl font-black mb-6">Transform Post-Discharge Care Today</h2>
                        <p className="text-blue-100 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
                            Join leading healthcare providers in reducing readmissions and improving patient outcomes with AI-powered monitoring
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Button className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold flex items-center gap-2">
                                Request Demo <ArrowRight className="w-5 h-5" />
                            </Button>
                            <Link href="/dashboard">
                                <Button variant="ghost" className="border-2 border-white text-white px-10 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-white hover:text-blue-600">
                                    Start Monitoring <ExternalLink className="w-5 h-5" />
                                </Button>
                            </Link>
                        </div>
                        <p className="mt-8 text-sm text-blue-200">No credit card required • Free 30-day trial • Setup in 5 minutes</p>
                    </div>
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-[80px]" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32 blur-[80px]" />
                </section>
            </main>

            {/* Real Footer */}
            <footer className="bg-[#0f172a] text-slate-400 pt-20 pb-10">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-4 gap-12 mb-20">
                        <div className="col-span-1 md:col-span-1 space-y-6">
                            <div className="flex items-center gap-2">
                                <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
                                    <Activity className="text-white w-5 h-5" />
                                </div>
                                <span className="text-xl font-bold tracking-tight text-white">CareBridge Pro</span>
                            </div>
                            <p className="text-sm leading-relaxed">AI-powered post-discharge monitoring that detects risk before complications happen. Supporting healthcare providers and patients for better recovery outcomes.</p>
                            <a href="mailto:info@carebridgepro.com" className="text-xs text-slate-300 flex items-center gap-2">
                                <FileText className="w-4 h-4" /> info@carebridgepro.com
                            </a>
                        </div>

                        <div>
                            <h6 className="text-white font-bold mb-6">Quick Links</h6>
                            <ul className="space-y-4 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">How It Works</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">SDG Impact</a></li>
                                <li><Link href="/dashboard" className="hover:text-white transition-colors">Patient Portal</Link></li>
                                <li><Link href="/doctor" className="hover:text-white transition-colors">Doctor Portal</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h6 className="text-white font-bold mb-6">About</h6>
                            <ul className="space-y-4 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Our Mission</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Technology</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                            </ul>
                        </div>

                        <div>
                            {/* Empty 4th col for spacing */}
                        </div>
                    </div>

                    <div className="border-t border-slate-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="bg-slate-800/50 p-4 rounded-xl text-[10px] leading-relaxed max-w-2xl border border-slate-700">
                            <span className="font-bold text-white block mb-1 uppercase tracking-widest">Medical Disclaimer</span>
                            CareBridge Pro is a clinical decision-support prototype and does not replace professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions regarding a medical condition.
                        </div>
                        <div className="text-right">
                            <p className="text-[10px]">&copy; 2026 CareBridge Pro. All rights reserved.</p>
                            <p className="text-[10px] mt-1 text-emerald-500 font-bold">• Aligned with UN SDG 3: Good Health & Well-Being</p>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

