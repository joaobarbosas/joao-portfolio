import type { Locale } from '@/lib/i18n';
import type { Artifact } from '@/lib/content/projects';

/**
 * A verbatim excerpt from a repository, with its real line numbers.
 * Highlighted lines carry the point the caption makes.
 */
export function CodeExcerpt({ artifact, locale, label }: { artifact: Artifact; locale: Locale; label: string }) {
  const lines = artifact.text.split('\n');
  const start = artifact.start ?? 1;
  const numbered = artifact.kind === 'code';

  return (
    <figure className="code-excerpt min-w-0 border border-rule bg-paper-2">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-rule px-4 py-3">
        <span className="label text-ink">{label}</span>
        <span className="font-mono text-[0.6875rem] break-all text-ink-3">{artifact.file}</span>
      </div>
      <pre className="py-4 font-mono text-[0.6875rem] leading-[1.7] sm:text-[0.78rem]">
        <code className="grid" data-numbered={numbered || undefined}>
          {lines.map((line, i) => {
            const n = start + i;
            const hl = numbered && artifact.highlight?.includes(n);
            return (
              <span key={i} className={`code-line ${hl ? 'is-hl' : ''}`}>
                {numbered && (
                  <span aria-hidden="true" className="ln">
                    {n}
                  </span>
                )}
                <span className={`code-text ${line.trimStart().startsWith('//') || line.startsWith('$') ? 'text-ink-3' : ''}`}>{line || ' '}</span>
              </span>
            );
          })}
        </code>
      </pre>
      <figcaption className="border-t border-rule px-4 py-3 text-sm text-ink-2">{artifact.caption[locale]}</figcaption>
    </figure>
  );
}
