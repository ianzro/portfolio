'use client';

import Link from 'next/link';
import { forwardRef, useEffect, useState, type ComponentProps } from 'react';
import { preserveSearch } from '../lib/urls';

type Props = Omit<ComponentProps<typeof Link>, 'href'> & { href: string };

export const AppLink = forwardRef<HTMLAnchorElement, Props>(function AppLink({ href, ...props }, ref) {
  const [resolved, setResolved] = useState(href);

  useEffect(() => {
    setResolved(preserveSearch(href));
  }, [href]);

  return <Link ref={ref} href={resolved} {...props} />;
});
