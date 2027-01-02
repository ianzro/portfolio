'use client';

import { useEffect, useState } from 'react';
import { applyConsent, CONSENT_KEY } from '../lib/analytics';

export function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(!localStorage.getItem(CONSENT_KEY));
  }, []);

  if (!open) return null;

  function choose(granted: boolean) {
    localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied');
    applyConsent(granted);
    setOpen(false);
  }

  return (
    <div className="consent-bar" role="dialog" aria-label="Analytics cookies">
      <p>A small analytics cookie helps me see which pages are useful. Nothing is set until you choose.</p>
      <div className="consent-actions">
        <button type="button" className="button button-small" onClick={() => choose(true)}>Accept</button>
        <button type="button" className="button-text" onClick={() => choose(false)}>Decline</button>
      </div>
    </div>
  );
}
