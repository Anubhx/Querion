/** Two filled and two outlined tiles. */
export function Mark({ className = 'size-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="0" y="0" width="11" height="11" rx="2.5" fill="#0F3BFF" />
      <rect x="13" y="13" width="11" height="11" rx="2.5" fill="#0F3BFF" />
      <rect x="14" y="1" width="9" height="9" rx="2" fill="none" stroke="#0F3BFF" strokeWidth="2" />
      <rect x="1" y="14" width="9" height="9" rx="2" fill="none" stroke="#0F3BFF" strokeWidth="2" />
    </svg>
  );
}
