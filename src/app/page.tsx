'use client';

import LandingPage from '@/components/LandingPage';
import { AppProvider } from '@/lib/context';

export default function Home() {
  return (
    <AppProvider>
      <LandingPage />
    </AppProvider>
  );
}
