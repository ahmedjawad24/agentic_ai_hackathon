'use client';

import PatientDashboard from '@/components/dashboard/PatientDashboard';
import { AppProvider } from '@/lib/context';

export default function DashboardRoute() {
    return (
        <AppProvider>
            <PatientDashboard />
        </AppProvider>
    );
}
