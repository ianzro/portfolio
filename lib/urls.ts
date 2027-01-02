export function preserveSearch(href: string): string {
  if (typeof window === 'undefined') return href;
  if (!href || href.startsWith('mailto:') || href.startsWith('tel:')) return href;
  if (/^https?:/i.test(href)) return href;
  if (href.startsWith('#')) return href;
  try {
    const next = new URL(href, window.location.origin);
    const current = new URLSearchParams(window.location.search);
    current.forEach((value, key) => {
      if (!next.searchParams.has(key)) next.searchParams.set(key, value);
    });
    return `${next.pathname}${next.search}${next.hash}`;
  } catch {
    return href;
  }
}

export function outboundDestination(href: string): string {
  try {
    const host = new URL(href, 'https://ianzro.com').hostname.replace(/^www\./, '');
    if (host === 'linkedin.com' || host.endsWith('.linkedin.com')) return 'linkedin';
    if (host === 'github.com' || host.endsWith('.github.com')) return 'github';
    return host;
  } catch {
    return 'unknown';
  }
}
