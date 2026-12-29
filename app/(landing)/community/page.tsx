import type { Metadata } from 'next';
import SiteFooter from '@/components/landing/SiteFooter';
import PartnerStrip from '@/components/landing/PartnerStrip';
import CommunityHero from '@/components/landing/CommunityHero';
import NetworkStats from '@/components/landing/NetworkStats';
import CommunitySections from '@/components/landing/CommunitySections';
import CookieNotice from '@/components/landing/CookieNotice';

export const metadata: Metadata = {
  title: 'Community, Flux Network',
  description: 'Werde Teil der Flux Network Community, Discord, Gaming, Entwicklung und mehr.',
};


export default function CommunityPage() {
  return (
    <>

      {/* HERO */}
      <CommunityHero />

      <NetworkStats />

      <CommunitySections />

      <PartnerStrip />

      <SiteFooter />
      <CookieNotice />
    </>
  );
}
