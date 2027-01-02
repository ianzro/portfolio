'use client';

import { sendGAEvent } from '@next/third-parties/google';

export const GA_ID = (process.env.NEXT_PUBLIC_GA_ID || 'G-N9QD4TJ3D2').trim();
export const CONSENT_KEY = 'ianzro-analytics';

export function isAnalyticsHost(hostname = typeof window === 'undefined' ? '' : window.location.hostname) {
  return hostname === 'ianzro.com' || hostname === 'www.ianzro.com';
}

export function analyticsEnabled() {
  return Boolean(GA_ID) && typeof window !== 'undefined' && isAnalyticsHost();
}

export function track(name: string, params?: Record<string, string>) {
  if (!analyticsEnabled()) return;
  sendGAEvent('event', name, params ?? {});
}

type Gtag = (...args: unknown[]) => void;

export function applyConsent(granted: boolean) {
  if (typeof window === 'undefined') return;
  const gtag = (window as Window & { gtag?: Gtag }).gtag;
  if (typeof gtag !== 'function') return;
  gtag('consent', 'update', { analytics_storage: granted ? 'granted' : 'denied' });
}

export function initConsentDefaults() {
  const w = window as Window & { gtag?: Gtag };
  w.dataLayer = w.dataLayer || [];
  w.gtag = w.gtag || function gtag() {
    w.dataLayer!.push(arguments as unknown as Object);
  };
  w.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500
  });
  const stored = localStorage.getItem(CONSENT_KEY);
  if (stored === 'granted') applyConsent(true);
  if (stored === 'denied') applyConsent(false);
  return stored;
}
