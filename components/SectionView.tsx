'use client';

import { useEffect, useRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { track } from '../lib/analytics';

function halfVisible(entry: IntersectionObserverEntry) {
  if (!entry.isIntersecting) return false;
  if (entry.intersectionRatio >= 0.5) return true;
  const viewport = entry.rootBounds?.height ?? window.innerHeight;
  return entry.intersectionRect.height >= viewport * 0.5;
}

export function SectionView({
  name,
  children,
  ...rest
}: { name: string; children: ReactNode } & ComponentPropsWithoutRef<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const sent = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry || sent.current || !halfVisible(entry)) return;
        sent.current = true;
        track('section_view', { section: name });
        observer.disconnect();
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [name]);

  return (
    <section ref={ref} {...rest}>
      {children}
    </section>
  );
}
