'use client';

import { useCallback, useEffect, useId, useState } from 'react';
import { CONSENT_OPEN_EVENT, saveConsent } from '../lib/analytics';

export function ConsentBanner({ preview = false, askOnLoad = false }: { preview?: boolean; askOnLoad?: boolean }) {
  const [open, setOpen] = useState(preview);
  const [asSettings, setAsSettings] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (preview) {
      setOpen(true);
      return;
    }
    if (askOnLoad) setOpen(true);
  }, [preview, askOnLoad]);

  useEffect(() => {
    function onOpen() {
      setAsSettings(true);
      setOpen(true);
    }
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, onOpen);
  }, []);

  const choose = useCallback((granted: boolean) => {
    if (!preview) saveConsent(granted);
    setOpen(false);
    setAsSettings(false);
  }, [preview]);

  const dismiss = useCallback(() => {
    if (asSettings) {
      setOpen(false);
      setAsSettings(false);
      return;
    }
    choose(false);
  }, [asSettings, choose]);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('consent-open');
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') dismiss();
    }
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('consent-open');
      document.removeEventListener('keydown', onKey);
    };
  }, [open, dismiss]);

  if (!open) return null;

  return (
    <div className="consent-card" role="dialog" aria-modal="false" aria-labelledby={titleId}>
      <button
        type="button"
        className="consent-dismiss"
        aria-label={asSettings ? 'Close cookie settings' : 'Decline analytics cookies'}
        onClick={dismiss}
      >
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path d="M3.2 3.2l9.6 9.6M12.8 3.2l-9.6 9.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
      <p id={titleId}>Okay to use a cookie to see which pages help?</p>
      <div className="consent-actions">
        <button type="button" className="button button-small" onClick={() => choose(true)}>Accept</button>
        <button type="button" className="button-text" onClick={() => choose(false)}>Decline</button>
      </div>
    </div>
  );
}
