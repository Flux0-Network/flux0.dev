'use client';

import { useState, useEffect } from 'react';

export default function IntroOverlay() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      if (!sessionStorage.getItem('flux0-intro-seen')) {
        sessionStorage.setItem('flux0-intro-seen', '1');
        setMounted(true);
        setTimeout(() => setMounted(false), 2200);
      }
    } catch {
      /* sessionStorage blocked */
    }
  }, []);

  if (!mounted) return null;

  return (
    <div className="intro-overlay" aria-hidden="true">
      <span className="intro-word">FLUX0</span>
      <div className="intro-pct">100%</div>
    </div>
  );
}
