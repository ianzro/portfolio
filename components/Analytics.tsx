'use client';

import { GoogleAnalytics } from '@next/third-parties/google';
import { useEffect, useState } from 'react';
import { analyticsEnabled, GA_ID, initConsentDefaults } from '../lib/analytics';
import { ConsentBanner } from './ConsentBanner';

export function Analytics() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!analyticsEnabled()) return;
    initConsentDefaults();
    setReady(true);
  }, []);

  if (!ready || !GA_ID) return null;

  return (
    <>
      <GoogleAnalytics gaId={GA_ID} />
      <ConsentBanner />
    </>
  );
}
