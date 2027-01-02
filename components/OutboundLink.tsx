'use client';

import type { ReactNode } from 'react';
import { track } from '../lib/analytics';
import { outboundDestination } from '../lib/urls';

export function OutboundLink({
  href,
  className,
  children
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={() => track('outbound_click', { destination: outboundDestination(href) })}
    >
      {children}
    </a>
  );
}
