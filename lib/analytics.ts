'use client';

import { sendGAEvent } from '@next/third-parties/google';

export const GA_ID = (process.env.NEXT_PUBLIC_GA_ID || 'G-N9QD4TJ3D2').trim();
export const CONSENT_KEY = 'ianzro-analytics';
export const REGION_KEY = 'ianzro-region';
export const CONSENT_OPEN_EVENT = 'ianzro-consent-open';

export const CONSENT_COUNTRIES = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU',
  'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
  'IS', 'LI', 'NO', 'GB', 'CH'
]);

export function isAnalyticsHost(hostname = typeof window === 'undefined' ? '' : window.location.hostname) {
  return hostname === 'ianzro.com' || hostname === 'www.ianzro.com';
}

export function analyticsEnabled() {
  return Boolean(GA_ID) && typeof window !== 'undefined' && isAnalyticsHost();
}

export function forceShowConsentBanner() {
  if (typeof window === 'undefined') return false;
  const { hostname, search } = window.location;
  const local = hostname === 'localhost' || hostname === '127.0.0.1';
  return local && new URLSearchParams(search).get('consent') === 'show';
}

export function track(name: string, params?: Record<string, string | number>) {
  if (!analyticsEnabled()) return;
  sendGAEvent('event', name, params ?? {});
}

type Gtag = (...args: unknown[]) => void;

function gtagFn() {
  return (window as Window & { gtag?: Gtag }).gtag;
}

export function applyConsent(granted: boolean) {
  if (typeof window === 'undefined') return;
  const gtag = gtagFn();
  if (typeof gtag !== 'function') return;
  gtag('consent', 'update', { analytics_storage: granted ? 'granted' : 'denied' });
}

export function parseTraceCountry(trace: string): string | null {
  const match = /(?:^|\r?\n)loc=([A-Z0-9]{2,3})(?:\r?\n|$)/.exec(trace);
  return match ? match[1] : null;
}

export function countryRequiresConsent(country: string | null): boolean {
  if (!country || country.length !== 2 || country === 'XX') return true;
  return CONSENT_COUNTRIES.has(country);
}

let regionPromise: Promise<string | null> | null = null;

export function detectCountry(): Promise<string | null> {
  if (!regionPromise) regionPromise = loadCountry();
  return regionPromise;
}

async function loadCountry(): Promise<string | null> {
  try {
    const cached = sessionStorage.getItem(REGION_KEY);
    if (cached) return cached === 'unknown' ? null : cached;
  } catch {
    /* private mode */
  }
  try {
    const res = await fetch('/cdn-cgi/trace', { cache: 'no-store' });
    if (!res.ok) throw new Error('trace');
    const loc = parseTraceCountry(await res.text());
    cacheRegion(loc ?? 'unknown');
    return loc;
  } catch {
    cacheRegion('unknown');
    return null;
  }
}

function cacheRegion(value: string) {
  try {
    sessionStorage.setItem(REGION_KEY, value);
  } catch {
    /* private mode */
  }
}

export function storedConsent(): 'granted' | 'denied' | null {
  if (typeof window === 'undefined') return null;
  const value = localStorage.getItem(CONSENT_KEY);
  return value === 'granted' || value === 'denied' ? value : null;
}

export function saveConsent(granted: boolean) {
  localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied');
  applyConsent(granted);
}

export function openConsentSettings() {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}

export function ensureGtag() {
  const w = window as Window & { gtag?: Gtag };
  w.dataLayer = w.dataLayer || [];
  w.gtag = w.gtag || function gtag() {
    w.dataLayer!.push(arguments as unknown as Object);
  };
}

export function initConsentDefaults() {
  ensureGtag();
  const stored = storedConsent();
  if (stored === 'granted') applyConsent(true);
  else if (stored === 'denied') applyConsent(false);
  else void detectCountry();
  return stored;
}
