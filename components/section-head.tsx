import type { ReactNode } from 'react';

export function SectionHead({ index, label, title, intro, id }: { index: string; label: string; title: ReactNode; intro?: string; id?: string }) {
  return (
    <div className="grid gap-y-5 lg:grid-cols-12 lg:gap-x-8" data-reveal>
      <p className="label pt-1 lg:col-span-3 lg:pt-3">
        <span className="text-signal">§ {index}</span>
        <span className="mx-2 text-rule-strong" aria-hidden="true">
          /
        </span>
        {label}
      </p>
      <div className="lg:col-span-9">
        <h2 id={id} className="max-w-[24ch] font-serif text-title font-normal tracking-[-0.018em]">
          {title}
        </h2>
        {intro && <p className="mt-5 max-w-[62ch] text-ink-2">{intro}</p>}
      </div>
    </div>
  );
}
