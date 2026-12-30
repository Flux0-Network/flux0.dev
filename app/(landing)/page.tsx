import type { Metadata } from 'next';
import HeroSection from '@/components/landing/HeroSection';
import HubFeatureScroll from '@/components/landing/HubFeatureScroll';
import ProductScroll from '@/components/landing/ProductScroll';
import PartnerStrip from '@/components/landing/PartnerStrip';
import VreoCityLive from '@/components/landing/VreoCityLive';
import FaqSection from '@/components/landing/FaqSection';
import SiteFooter from '@/components/landing/SiteFooter';

export const metadata: Metadata = {
  title: 'Flux0 · Studio & Produkte',
  description: 'Flux0 baut Discord-Bots, Web-Apps und Developer-Tools.',
};

export default function LandingPage() {
  return (
    <>
      <main>
        <HeroSection />
        <HubFeatureScroll />
        <ProductScroll />
        <VreoCityLive />
        <PartnerStrip />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  );
}
