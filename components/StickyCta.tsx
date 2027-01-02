'use client';

import { TrackedCta } from './TrackedCta';

export function StickyCta({ href }: { href: string }) {
  return (
    <div className="sticky-cta">
      <TrackedCta className="button" href={href} location="sticky">
        Tell me what's stuck
      </TrackedCta>
    </div>
  );
}
