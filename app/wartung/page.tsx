import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Flux0 · Wartungsarbeiten',
  description: 'Wir überarbeiten gerade unsere Website. Schau bald wieder vorbei.',
  robots: { index: false, follow: false },
};

export default function WartungPage() {
  return (
    <main style={{
      minHeight: '100svh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      textAlign: 'center',
      background: '#fff',
      fontFamily: 'var(--font-space, "Geist", ui-sans-serif, system-ui, sans-serif)',
    }}>
      <Image
        src="/flux-logo.png"
        alt="Flux0"
        width={36}
        height={36}
        style={{ marginBottom: '2rem', opacity: 0.75 }}
      />

      <h1 style={{
        fontSize: 'clamp(1.75rem, 5vw, 3rem)',
        fontWeight: 700,
        letterSpacing: '-0.03em',
        lineHeight: 1.1,
        marginBottom: '1rem',
        color: '#111',
      }}>
        Wartungsarbeiten
      </h1>

      <p style={{
        fontSize: '1rem',
        color: '#666',
        lineHeight: 1.65,
        maxWidth: '380px',
        marginBottom: '2.5rem',
      }}>
        Wir überarbeiten gerade unsere Website.<br />
        Schau bald wieder vorbei.
      </p>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <a
          href="https://discord.gg/flux-network"
          target="_blank"
          rel="noopener"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '10px 22px',
            background: '#111',
            color: '#fff',
            borderRadius: '9999px',
            fontSize: '0.875rem',
            fontWeight: 600,
            textDecoration: 'none',
            letterSpacing: '-0.01em',
          }}
        >
          Discord
        </a>
        <a
          href="/changelog"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '10px 22px',
            background: 'transparent',
            color: '#111',
            border: '1px solid rgba(0,0,0,0.15)',
            borderRadius: '9999px',
            fontSize: '0.875rem',
            fontWeight: 500,
            textDecoration: 'none',
            letterSpacing: '-0.01em',
          }}
        >
          Updates ansehen
        </a>
      </div>
    </main>
  );
}
