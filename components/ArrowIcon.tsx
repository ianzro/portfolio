export function ArrowIcon({ diagonal = true }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" focusable="false" className="arrow-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {diagonal ? <path d="M5 15 15 5M6 5h9v9" /> : <path d="M3 10h14m-6-6 6 6-6 6" />}
    </svg>
  );
}
