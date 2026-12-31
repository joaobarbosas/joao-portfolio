import type { Locale } from '@/lib/i18n';
import type { Artifact } from '@/lib/content/projects';

/** A verbatim excerpt from a repository, with the line numbers it has there. */
export function CodeExcerpt({ artifact, locale }: { artifact: Artifact; locale: Locale }) {
  const start = artifact.start ?? 1;
  const numbered = artifact.kind === 'code';
  return (
    <figure className="code">
      <pre tabIndex={0} aria-label={artifact.file}>
        <code>
          {artifact.text.split('\n').map((line, i) => (
            <span key={i} className={numbered && artifact.highlight?.includes(start + i) ? 'hl' : undefined}>
              {numbered && <i aria-hidden="true">{start + i}</i>}
              {line || ' '}
              {'\n'}
            </span>
          ))}
        </code>
      </pre>
      <figcaption>
        {artifact.file}. {artifact.caption[locale]}
      </figcaption>
    </figure>
  );
}
