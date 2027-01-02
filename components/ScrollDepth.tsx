'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { track } from '../lib/analytics';

const MARKS = [25, 50, 75, 90];

export function ScrollDepth() {
  const pathname = usePathname();

  useEffect(() => {
    const sent = new Set<number>();

    function measure() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const percent = max <= 0 ? 100 : (window.scrollY / max) * 100;
      for (const mark of MARKS) {
        if (percent >= mark && !sent.has(mark)) {
          sent.add(mark);
          track('scroll_depth', { percent: mark });
        }
      }
    }

    measure();
    window.addEventListener('scroll', measure, { passive: true });
    return () => window.removeEventListener('scroll', measure);
  }, [pathname]);

  return null;
}
