'use client';

import type { ReactNode } from 'react';
import { track } from '../lib/analytics';

export function TrackedCta({
  href,
  location,
  className,
  children
}: {
  href: string;
  location: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a className={className} href={href} onClick={() => track('cta_click', { location })}>
      {children}
    </a>
  );
}
