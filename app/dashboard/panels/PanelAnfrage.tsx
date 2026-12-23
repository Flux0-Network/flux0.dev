'use client';

import { useState } from 'react';
import { useLang } from '@/lib/i18n';

const PAKETE = ['Starter', 'Business', 'Premium', 'Individuell'];
const paketLabel = (p: string, lang: 'de' | 'en') => (p === 'Individuell' && lang === 'en' ? 'Custom' : p);

export default function PanelAnfrage() {
  const { lang } = useLang();
  const [paket, setPaket] = useState('Starter');
  const [beschreibung, setBeschreibung] = useState('');
  const [budget, setBudget] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!beschreibung.trim()) { setError(lang === 'de' ? 'Bitte beschreibe dein Projekt.' : 'Please describe your project.'); return; }
    setError('');
    setLoading(true);
    try {
      const r = await fetch('/api/anfrage', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paket, beschreibung, budget }),
      });
      if (!r.ok) throw new Error((await r.json()).error || 'Fehler');
      setSuccess(true);
    } catch {
      setError(lang === 'de'
        ? 'Senden fehlgeschlagen, versuch es nochmal oder schreib uns direkt auf Discord.'
        : 'Sending failed, please try again or message us directly on Discord.');
    }
    setLoading(false);
  }

  if (success) {
    return (
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, padding: '20px 24px', background: 'var(--surface)', borderRadius: 12, border: '1px solid var(--border-md)' }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
        <div>
          <strong>{lang === 'de' ? 'Anfrage gesendet!' : 'Request sent!'}</strong>
          <p style={{ color: 'var(--dim)', fontSize: '0.85rem', marginTop: 4 }}>{lang === 'de' ? 'Wir melden uns innerhalb von 24 Stunden, schau auch in deinen Discord.' : 'We\u2019ll get back to you within 24 hours — keep an eye on your Discord too.'}</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 520 }}>
      {/* Paket auswahl */}
      <div>
        <label style={{ fontSize: '0.8rem', color: 'var(--dim)', display: 'block', marginBottom: 8 }}>{lang === 'de' ? 'Paket' : 'Package'}</label>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {PAKETE.map(p => (
            <button
              key={p}
              type="button"
              onClick={() => setPaket(p)}
              style={{ padding: '6px 16px', borderRadius: 20, border: `1px solid ${paket === p ? 'var(--fg)' : 'var(--border-md)'}`, background: paket === p ? 'var(--fg)' : 'none', color: paket === p ? 'var(--bg)' : 'var(--muted)', cursor: 'pointer', fontSize: '0.84rem', fontFamily: 'inherit', fontWeight: paket === p ? 600 : 400 }}
            >
              {paketLabel(p, lang)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label style={{ fontSize: '0.8rem', color: 'var(--dim)', display: 'block', marginBottom: 6 }}>{lang === 'de' ? 'Projektbeschreibung *' : 'Project description *'}</label>
        <textarea
          value={beschreibung}
          onChange={e => setBeschreibung(e.target.value)}
          placeholder={lang === 'de'
            ? 'Beschreibe dein Projekt so genau wie möglich, was soll gebaut werden, wer ist die Zielgruppe, welche Funktionen braucht du?'
            : 'Describe your project as precisely as possible — what should be built, who is the target audience, which features do you need?'}
          rows={5}
          style={{ width: '100%', padding: '10px 14px', background: 'var(--surface)', border: '1px solid var(--border-md)', borderRadius: 10, color: 'var(--fg)', fontSize: '0.88rem', fontFamily: 'inherit', outline: 'none', resize: 'vertical', boxSizing: 'border-box' }}
        />
      </div>

      <div>
        <label style={{ fontSize: '0.8rem', color: 'var(--dim)', display: 'block', marginBottom: 6 }}>{lang === 'de' ? 'Budget (optional)' : 'Budget (optional)'}</label>
        <input
          value={budget}
          onChange={e => setBudget(e.target.value)}
          placeholder={lang === 'de' ? 'z.B. 500–1500€' : 'e.g. €500–1500'}
          style={{ width: '100%', padding: '9px 14px', background: 'var(--surface)', border: '1px solid var(--border-md)', borderRadius: 10, color: 'var(--fg)', fontSize: '0.88rem', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box' }}
        />
      </div>

      {error && <div style={{ padding: '10px 14px', background: 'rgba(245,158,11,.08)', border: '1px solid #f59e0b', borderRadius: 8, color: '#f59e0b', fontSize: '0.84rem' }}>{error}</div>}

      <button type="submit" disabled={loading} style={{ padding: '11px 20px', background: 'var(--fg)', color: 'var(--bg)', border: 'none', borderRadius: 10, fontSize: '0.9rem', fontWeight: 600, fontFamily: 'inherit', cursor: loading ? 'default' : 'pointer', opacity: loading ? 0.7 : 1, alignSelf: 'flex-start' }}>
        {loading ? (lang === 'de' ? 'Wird gesendet…' : 'Sending…') : (lang === 'de' ? 'Anfrage senden →' : 'Send request →')}
      </button>
    </form>
  );
}
