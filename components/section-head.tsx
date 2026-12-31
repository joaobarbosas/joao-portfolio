import type { ReactNode } from 'react';

export function SectionHead({ title, intro, id }: { title: ReactNode; intro?: string; id?: string }) {
  return (
    <div data-reveal>
      <h2 id={id} className="max-w-[24ch] text-title font-semibold tracking-[-0.025em]">
        {title}
      </h2>
      {intro && <p className="mt-4 max-w-[62ch] text-ink-2">{intro}</p>}
    </div>
  );
}
