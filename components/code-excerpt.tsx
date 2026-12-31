import type { ReactNode } from 'react';
import type { Locale } from '@/lib/i18n';
import type { Artifact } from '@/lib/content/projects';

const token =
  /(\/\/.*|^\s*#.*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|\b(public|private|static|class|out|return|if|else|for|foreach|while|var|const|let|await|async|new|try|catch|def|import|from|bool|string|decimal|int|void|true|false|null|None|True|False|in|not|and|or|with|as|use|useEffect)\b/g;

/** Three quiet colours: comments, strings and keywords. */
function highlight(line: string): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of line.matchAll(token)) {
    if (m.index > last) out.push(line.slice(last, m.index));
    out.push(
      <span key={m.index} className={m[1] ? 'c' : m[2] ? 's' : 'k'}>
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  out.push(line.slice(last));
  return out;
}

/** A verbatim excerpt from a repository, with the line numbers it has there. */
export function CodeExcerpt({ artifact, locale }: { artifact: Artifact; locale: Locale }) {
  const start = artifact.start ?? 1;
  const numbered = artifact.kind === 'code';
  return (
    <figure className="code">
      <figcaption>
        <strong>{artifact.file}</strong>
        <span>{artifact.caption[locale]}</span>
      </figcaption>
      <pre tabIndex={0} role="region" aria-label={artifact.file}>
        <code>
          {artifact.text.split('\n').map((line, i) => (
            <span key={i} className={numbered && artifact.highlight?.includes(start + i) ? 'row hl' : 'row'}>
              {numbered && <i aria-hidden="true">{start + i}</i>}
              {numbered ? highlight(line) : line || ' '}
              {'\n'}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
