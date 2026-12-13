import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Flux0 · Studio & Produkte',
  description: 'Flux0 baut Discord-Bots, Web-Apps und Developer-Tools.',
};

export default function LandingPage() {
  return (
    <main style={{
      minHeight: '100svh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-space, "Geist", ui-sans-serif, system-ui, sans-serif)',
      color: '#111',
      background: '#fff',
    }}>
      <p style={{ color: '#999', fontSize: '0.875rem' }}>Coming soon.</p>
    </main>
  );
}
