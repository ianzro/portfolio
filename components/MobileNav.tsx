'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { ArrowIcon } from './ArrowIcon';
import { track } from '../lib/analytics';

export function MobileNav({ assessmentHref }: { assessmentHref: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const close = (restoreFocus = false) => {
    if (restoreFocus || panelRef.current?.contains(document.activeElement)) {
      buttonRef.current?.focus();
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;

    firstLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      close(true);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };

    const media = matchMedia('(max-width: 650px)');
    const onViewportChange = () => {
      if (!media.matches) close();
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    media.addEventListener('change', onViewportChange);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      media.removeEventListener('change', onViewportChange);
    };
  }, [open]);

  return (
    <div className="mobile-nav" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => {
          if (open) close(true);
          else setOpen(true);
        }}
      >
        <svg className="menu-icon-open" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg className="menu-icon-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
        <span aria-hidden="true">{open ? 'Close' : 'Menu'}</span>
      </button>
      <div id={panelId} className="mobile-nav-panel" hidden={!open} ref={panelRef}>
        <nav aria-label="Mobile navigation">
          <Link ref={firstLinkRef} href="/#work" onClick={() => close(true)}>Work</Link>
          <Link href="/#about" onClick={() => close(true)}>About</Link>
          <Link href="/profile" onClick={() => close(true)}>Experience</Link>
          <a
            className="button button-small mobile-nav-cta"
            href={assessmentHref}
            onClick={() => {
              track('cta_click', { location: 'mobile_nav' });
              close(true);
            }}
          >
            Email me{assessmentHref.startsWith('#') ? null : <> <ArrowIcon /></>}
          </a>
        </nav>
      </div>
    </div>
  );
}
