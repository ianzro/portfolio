'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { track } from '../lib/analytics';
import { preserveSearch } from '../lib/urls';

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
  const [resolved, setResolved] = useState(href);

  useEffect(() => {
    setResolved(preserveSearch(href));
  }, [href]);

  return (
    <a className={className} href={resolved} onClick={() => track('cta_click', { location })}>
      {children}
    </a>
  );
}
