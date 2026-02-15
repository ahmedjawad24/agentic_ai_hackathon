'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { CheckInEntry } from '@/lib/context';

export function RiskTrendChart({ history }: { history: CheckInEntry[] }) {
    const data = history.map(entry => ({
        date: new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        risk: entry.score,
        pain: entry.metrics.painLevel * 10, // Scaled to 100 for visual parity
        temp: (entry.metrics.temperature - 97) * 12 // Scaled: 97->0, 98.6->19, 105->96 for visual parity
    }));

    return (
        <div className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis
                        dataKey="date"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#64748b', fontSize: 10, fontWeight: 800 }}
                        dy={10}
                    />
                    <YAxis
                        hide
                        domain={[0, 110]}
                    />
                    <Tooltip
                        contentStyle={{
                            borderRadius: '20px',
                            border: 'none',
                            boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                            padding: '16px',
                            fontSize: '11px',
                            fontWeight: 'bold',
                            background: 'rgba(255, 255, 255, 0.95)',
                            backdropFilter: 'blur(8px)'
                        }}
                    />
                    <Legend
                        verticalAlign="top"
                        height={36}
                        iconType="circle"
                        formatter={(value) => <span className="text-[10px] font-black uppercase text-slate-500 tracking-tighter ml-1">{value} History</span>}
                    />
                    <Line
                        type="monotone"
                        dataKey="risk"
                        name="Risk"
                        stroke="#3b82f6"
                        strokeWidth={4}
                        dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }}
                        activeDot={{ r: 6, strokeWidth: 0 }}
                        animationDuration={1500}
                    />
                    <Line
                        type="monotone"
                        dataKey="pain"
                        name="Pain"
                        stroke="#ef4444"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        dot={{ r: 3, fill: '#ef4444', strokeWidth: 2, stroke: '#fff' }}
                        animationDuration={1500}
                    />
                    <Line
                        type="monotone"
                        dataKey="temp"
                        name="Temp"
                        stroke="#f59e0b"
                        strokeWidth={2}
                        strokeDasharray="3 3"
                        dot={{ r: 3, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }}
                        animationDuration={1500}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
