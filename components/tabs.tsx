'use client';

import { Children, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

type Props = { label: string; tabs: { id: string; label: string }[]; children: ReactNode };

/** Puts the start of the open section right under the bar. */
function toTop(area: HTMLElement | null, bar: HTMLElement | null) {
  if (area && bar) window.scrollTo({ top: area.getBoundingClientRect().top + window.scrollY - bar.offsetHeight });
}

/**
 * The homepage sections, one at a time. The bar sticks to the bottom of the screen while the
 * opening is visible and to the top while reading. Each section keeps its own address (#projects).
 */
export function Tabs({ label, tabs, children }: Props) {
  const [active, setActive] = useState(tabs[0].id);
  const area = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const open = () => {
      const id = window.location.hash.slice(1);
      if (!tabs.some((t) => t.id === id)) return;
      setActive(id);
      window.requestAnimationFrame(() => toTop(area.current, bar.current));
    };
    const first = window.setTimeout(open, 0);
    window.addEventListener('hashchange', open);
    return () => {
      window.clearTimeout(first);
      window.removeEventListener('hashchange', open);
    };
  }, [tabs]);

  function select(id: string) {
    setActive(id);
    window.history.replaceState(null, '', `#${id}`);
    window.requestAnimationFrame(() => toTop(area.current, bar.current));
  }

  function onKeyDown(e: KeyboardEvent) {
    const at = tabs.findIndex((t) => t.id === active);
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = tabs[(to + tabs.length) % tabs.length];
    select(next.id);
    document.getElementById(`tab-${next.id}`)?.focus({ preventScroll: true });
  }

  return (
    <>
      <div className="tabs" ref={bar}>
        <div className="wrap" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={t.id === active}
              aria-controls={t.id}
              tabIndex={t.id === active ? 0 : -1}
              onClick={() => select(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="wrap panels" id="content" tabIndex={-1} ref={area}>
        {Children.map(children, (child, i) => (
          <div role="tabpanel" id={tabs[i].id} aria-labelledby={`tab-${tabs[i].id}`} tabIndex={-1} hidden={tabs[i].id !== active}>
            {child}
          </div>
        ))}
      </div>
    </>
  );
}
