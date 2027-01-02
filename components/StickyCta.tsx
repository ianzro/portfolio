export function StickyCta({ href }: { href: string }) {
  return (
    <div className="sticky-cta">
      <a className="button" href={href}>Tell me what's stuck</a>
    </div>
  );
}
