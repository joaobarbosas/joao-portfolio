import type { CSSProperties } from 'react';

/** One form per automation bot João wrote at Facility. An illustration, not live data. */
export function BankPortals({ alt, title, body }: { alt: string; title: string; body: string }) {
  return (
    <figure className="rounded-xl bg-paper-2 p-5 sm:p-7">
      <div role="img" aria-label={alt} className="portals">
        {Array.from({ length: 16 }, (_, n) => (
          <div key={n} className="portal" style={{ '--n': n } as CSSProperties}>
            {[0, 1, 2].map((f) => (
              <i key={f} style={{ '--f': f } as CSSProperties} />
            ))}
          </div>
        ))}
      </div>
      <figcaption className="mt-6">
        <p className="text-lg leading-snug font-semibold tracking-[-0.01em]">{title}</p>
        <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-2">{body}</p>
      </figcaption>
    </figure>
  );
}
