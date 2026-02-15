'use client';

import DoctorDashboard from '@/components/doctor/DoctorDashboard';
import { AppProvider } from '@/lib/context';

export default function DoctorRoute() {
    return (
        <AppProvider>
            <DoctorDashboard />
        </AppProvider>
    );
}
