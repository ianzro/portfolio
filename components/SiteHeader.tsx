import Link from 'next/link';

export function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-5 text-sm sm:px-6">
      <Link href="/" className="font-semibold tracking-tight text-text" aria-label="Ian Magtaas home">ian<span className="text-accent">.zro</span></Link>
      <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-muted sm:gap-x-6">
        <Link href="/#services">Services</Link>
        <Link href="/#work">Work</Link>
        <Link href="/#about">About</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}
