'use client';

import { useState, useEffect } from 'react';
import { useLang } from '@/lib/i18n';

export default function CookieNotice() {
  const { lang } = useLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem('flux0-cookies-accepted')) setVisible(true);
    } catch {}
  }, []);

  function accept() {
    try { localStorage.setItem('flux0-cookies-accepted', '1'); } catch {}
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="cookie-notice" style={{ display: 'flex' }}>
      <p>
        {lang === 'de' ? (
          <>
            Wir verwenden Cookies, um die Webseite zu verbessern. Mehr in unserer{' '}
            <a href="/datenschutz">Datenschutzerklärung</a>.
          </>
        ) : (
          <>
            We use cookies to improve the website. Read more in our{' '}
            <a href="/datenschutz">privacy policy</a>.
          </>
        )}
      </p>
      <div className="cookie-notice-actions">
        <button className="cookie-accept" onClick={accept}>
          {lang === 'de' ? 'Akzeptieren' : 'Accept'}
        </button>
        <button className="cookie-close" onClick={accept} aria-label={lang === 'de' ? 'Schließen' : 'Close'}>✕</button>
      </div>
    </div>
  );
}
