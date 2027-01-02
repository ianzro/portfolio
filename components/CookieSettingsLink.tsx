'use client';

import { openConsentSettings } from '../lib/analytics';

export function CookieSettingsLink() {
  return (
    <button type="button" className="cookie-settings" onClick={openConsentSettings}>
      Cookie settings
    </button>
  );
}
