/* Simplified flags drawn as SVG: emoji flags don't render on Windows. */
export function FlagBR() {
  return (
    <svg viewBox="0 0 20 14" width="18" height="12.6" aria-hidden="true" className="shrink-0">
      <rect width="20" height="14" fill="#1f8a4c" />
      <path d="M10 1.6 18.2 7 10 12.4 1.8 7Z" fill="#f2c200" />
      <circle cx="10" cy="7" r="3.1" fill="#1e3a8a" />
      <path d="M7.1 6.3c1.9-.5 4-.2 5.7.9" stroke="#fff" strokeWidth=".6" fill="none" />
    </svg>
  );
}

export function FlagUS() {
  return (
    <svg viewBox="0 0 20 14" width="18" height="12.6" aria-hidden="true" className="shrink-0">
      <rect width="20" height="14" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((y) => (
        <rect key={y} y={y * (14 / 13)} width="20" height={14 / 13} fill="#b42318" />
      ))}
      <rect width="9" height={(14 / 13) * 7} fill="#1e3a8a" />
    </svg>
  );
}
