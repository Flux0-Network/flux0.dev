import type { Metadata } from 'next';
import HeroSection from '@/components/landing/HeroSection';

export const metadata: Metadata = {
  title: 'Flux0 · Studio & Produkte',
  description: 'Flux0 baut Discord-Bots, Web-Apps und Developer-Tools.',
};

export default function LandingPage() {
  return (
    <main>
      <HeroSection />
    </main>
  );
}
