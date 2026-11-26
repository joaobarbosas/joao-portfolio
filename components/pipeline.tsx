import type { CSSProperties } from 'react';
import type { Locale } from '@/lib/i18n';
import type { Stage } from '@/lib/content/projects';

/**
 * A project's flow drawn as an ordered list: semantic for screen readers,
 * a diagram for everyone else. Dashed square = outside the codebase,
 * filled node = final output.
 */
export function Pipeline({
  stages,
  locale,
  caption,
  orient = 'vertical',
  detail = 'full',
  play = false,
}: {
  stages: Stage[];
  locale: Locale;
  caption?: string;
  orient?: 'vertical' | 'auto';
  detail?: 'full' | 'compact';
  /** Draw immediately on mount (for content swapped in by interaction). */
  play?: boolean;
}) {
  return (
    <figure
      className={play ? 'pipeline is-in' : 'pipeline'}
      data-orient={orient}
      data-observe={play ? undefined : true}
      data-play={play ? true : undefined}
    >
      {caption && <figcaption className="label mb-6">{caption}</figcaption>}
      <ol>
        {stages.map((s, i) => (
          <li key={i} data-kind={s.kind} style={{ '--i': i } as CSSProperties}>
            <div className="stage">
              <p className="stage-head label flex gap-2">
                <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-ink">{s.label[locale]}</span>
              </p>
              <p className="font-mono text-[0.8125rem] leading-snug break-words text-ink">{s.tech}</p>
              {s.note && <p className="text-sm leading-snug text-ink-2">{s.note[locale]}</p>}
              {detail === 'full' && s.ref && (
                <p className="font-mono text-[0.6875rem] leading-snug break-all text-ink-3">{s.ref}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
