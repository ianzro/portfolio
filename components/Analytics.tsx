'use client';

import { GoogleAnalytics } from '@next/third-parties/google';
import { useEffect, useState } from 'react';
import {
  analyticsEnabled,
  applyConsent,
  countryRequiresConsent,
  detectCountry,
  forceShowConsentBanner,
  GA_ID,
  initConsentDefaults
} from '../lib/analytics';
import { ConsentBanner } from './ConsentBanner';
import { ScrollDepth } from './ScrollDepth';

export function Analytics() {
  const [ready, setReady] = useState(false);
  const [preview, setPreview] = useState(false);
  const [askOnLoad, setAskOnLoad] = useState(false);

  useEffect(() => {
    if (forceShowConsentBanner()) setPreview(true);
    if (!analyticsEnabled()) return;

    const stored = initConsentDefaults();
    setReady(true);
    if (stored) return;

    let cancelled = false;
    detectCountry().then((country) => {
      if (cancelled) return;
      if (countryRequiresConsent(country)) setAskOnLoad(true);
      else applyConsent(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      {ready && GA_ID ? <GoogleAnalytics gaId={GA_ID} /> : null}
      <ConsentBanner preview={preview} askOnLoad={askOnLoad} />
      <ScrollDepth />
    </>
  );
}
