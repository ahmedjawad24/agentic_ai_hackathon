'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { HealthMetrics, RiskLevel, RiskResult, calculateRisk } from '@/lib/risk-engine';

export interface CheckInEntry extends RiskResult {
    date: string;
    metrics: HealthMetrics;
}

export interface Patient {
    id: string;
    name: string;
    diagnostics: string;
    recoveryDay: number;
    history: CheckInEntry[];
    readmissionRisk: number;
}

interface AppState {
    patients: Patient[];
    escalatedPatients: Patient[];
    activePatient: Patient | null;
    submitCheckIn: (metrics: HealthMetrics) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

const INITIAL_HISTORY: CheckInEntry[] = [
    {
        date: '2026-02-12',
        score: 18,
        level: 'Low',
        explanations: ['Initial baseline post-discharge looks healthy.'],
        readmissionRisk: 18,
        metrics: { temperature: 98.6, painLevel: 2, medicationTaken: true, fatigueLevel: 'Low', newSymptoms: '' }
    },
    {
        date: '2026-02-13',
        score: 25,
        level: 'Low',
        explanations: ['Slight increase in fatigue, expected for Day 2.'],
        readmissionRisk: 25,
        metrics: { temperature: 99.0, painLevel: 3, medicationTaken: true, fatigueLevel: 'Medium', newSymptoms: '' }
    },
    {
        date: '2026-02-14',
        score: 45,
        level: 'Moderate',
        explanations: ['Atypical pain increase detected counter to recovery protocol.'],
        readmissionRisk: 45,
        metrics: { temperature: 99.8, painLevel: 5, medicationTaken: true, fatigueLevel: 'Medium', newSymptoms: '' }
    }
];

const INITIAL_PATIENT: Patient = {
    id: 'p1',
    name: 'Ali Raza',
    diagnostics: 'Post-Appendectomy',
    recoveryDay: 4,
    readmissionRisk: 45,
    history: INITIAL_HISTORY
};

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [patients, setPatients] = useState<Patient[]>([INITIAL_PATIENT]);
    const [activePatient, setActivePatient] = useState<Patient | null>(INITIAL_PATIENT);

    const escalatedPatients = patients.filter(p =>
        p.history.length > 0 && p.history[p.history.length - 1].level === 'High'
    );

    const submitCheckIn = (metrics: HealthMetrics) => {
        if (!activePatient) return;

        // Pass history objects containing metrics and score to calculate trend
        const result = calculateRisk(metrics, activePatient.history);

        const newEntry: CheckInEntry = {
            ...result,
            date: new Date().toISOString().split('T')[0],
            metrics
        };

        const updatedPatient = {
            ...activePatient,
            history: [...activePatient.history, newEntry],
            recoveryDay: activePatient.recoveryDay + 1,
            readmissionRisk: result.readmissionRisk
        };

        setPatients(prev => prev.map(p => p.id === updatedPatient.id ? updatedPatient : p));
        setActivePatient(updatedPatient);
    };

    return (
        <AppContext.Provider value={{ patients, escalatedPatients, activePatient, submitCheckIn }}>
            {children}
        </AppContext.Provider>
    );
}

export function useAppState() {
    const context = useContext(AppContext);
    if (!context) throw new Error('useAppState must be used within an AppProvider');
    return context;
}
