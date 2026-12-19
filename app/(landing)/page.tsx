import type { Metadata } from 'next';
import HeroSection from '@/components/landing/HeroSection';
import HubFeatureScroll from '@/components/landing/HubFeatureScroll';

export const metadata: Metadata = {
  title: 'Flux0 · Studio & Produkte',
  description: 'Flux0 baut Discord-Bots, Web-Apps und Developer-Tools.',
};

export default function LandingPage() {
  return (
    <main>
      <HeroSection />
      <HubFeatureScroll />
    </main>
  );
}
