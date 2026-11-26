const glyph = { right: '→', left: '←', down: '↓', up: '↑', 'up-right': '↗' } as const;

/** Typographic arrow that nudges in its direction when the parent link is hovered. */
export function Arrow({ dir = 'right', className = '' }: { dir?: keyof typeof glyph; className?: string }) {
  return (
    <span aria-hidden="true" className={`nudge ${className}`} data-dir={dir}>
      {glyph[dir]}
    </span>
  );
}
