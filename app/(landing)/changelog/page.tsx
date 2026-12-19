import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import ChangelogClient from './ChangelogClient';

export const metadata: Metadata = {
  title: 'Updates, Flux Network',
  description: 'Alle Updates, Releases und Changelog-Einträge aus dem Flux Network Ökosystem.',
  openGraph: {
    title: 'Updates, Flux Network',
    description: 'Alle Updates, Releases und Changelog-Einträge aus dem Flux Network Ökosystem.',
    images: ['https://flux0.dev/og-image.png'],
  },
};

export default async function ChangelogPage({ searchParams }: { searchParams?: Promise<Record<string, string | string[] | undefined>> }) {
  const embed = ((await searchParams) || {}).embed === '1';
  if (!embed) redirect('/dashboard');
  return (
    <div className="embed-page">
      <main>
        <section className="hero-small">
          <div className="container">
            <div className="section-label-row">
              <span className="dot dot--grün" />
              CHANGELOG
            </div>
            <h1 className="hero-small-title">Was wir shipped haben.</h1>
            <p className="hero-small-sub">
              Alle Releases, Features und Fixes aus dem Flux Network Ökosystem.
            </p>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <ChangelogClient />
          </div>
        </section>
      </main>
    </div>
  );
}
