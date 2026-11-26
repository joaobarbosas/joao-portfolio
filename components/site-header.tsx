'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Fragment, useEffect, useRef, useState, type MouseEvent } from 'react';
import { htmlLang, localeName, saveLocalePreference, swapLocale, type Locale } from '@/lib/i18n';
import { FlagBR, FlagUS } from './flags';

type Labels = {
  nav: { experience: string; work: string; about: string; contact: string };
  menu: { open: string; close: string; label: string };
  language: string;
};

const sections = ['experience', 'work', 'about', 'contact'] as const;
type Section = (typeof sections)[number];

export function SiteHeader({ locale, labels, name }: { locale: Locale; labels: Labels; name: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const [active, setActive] = useState<Section | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Active section indicator (home only). Project pages belong to "work".
  useEffect(() => {
    if (!isHome) return;
    const els = sections.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    let frame = 0;
    // The active section is the last one whose top has passed 40% of the viewport.
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let found: Section | null = null;
      for (const el of els) if (el.getBoundingClientRect().top <= line) found = el.id as Section;
      // At the very bottom the last section wins even if it is short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) found = 'contact';
      setActive(found);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isHome]);

  const current: Section | null = isHome ? active : pathname.includes('/projects/') ? 'work' : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Mobile menu: lock scroll, close on Escape, keep focus inside, return focus on close.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    const button = menuButton.current;
    const focusables = () => Array.from(panel.current?.querySelectorAll<HTMLElement>('a, button') ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'Tab') {
        const items = [button, ...focusables()].filter((x): x is HTMLElement => !!x);
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      button?.focus();
    };
  }, [open]);

  function switchTo(target: Locale) {
    // Keep the page and, on the homepage, the section being read.
    const hash = isHome && active ? `#${active}` : '';
    return `${swapLocale(pathname, target)}${hash}`;
  }

  function onLanguage(e: MouseEvent<HTMLAnchorElement>, target: Locale) {
    saveLocalePreference(target);
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (target === locale) return;
    const href = switchTo(target);
    router.push(href, { scroll: href.includes('#') });
  }

  const navLinks = sections.map((id) => ({ id, href: `/${locale}#${id}`, text: labels.nav[id] }));

  const languageSwitch = (
    <div role="group" aria-label={labels.language} className="flex items-center font-mono text-xs">
      {(['pt', 'en'] as const).map((l, i) => (
        <Fragment key={l}>
          {i > 0 && (
            <span aria-hidden="true" className="px-1 text-rule-strong">
              |
            </span>
          )}
          <a
            href={switchTo(l)}
            hrefLang={htmlLang[l]}
            lang={htmlLang[l]}
            aria-current={l === locale ? 'true' : undefined}
            onClick={(e) => onLanguage(e, l)}
            className={`inline-flex min-h-11 items-center gap-1.5 px-1.5 tracking-[0.06em] transition-colors ${
              l === locale ? 'text-ink' : 'text-ink-3 hover:text-ink'
            }`}
          >
            <span className={l === locale ? '' : 'opacity-60 grayscale-[.4]'}>{l === 'pt' ? <FlagBR /> : <FlagUS />}</span>
            <span aria-hidden="true">{l.toUpperCase()}</span>
            <span className="sr-only">{localeName[l]}</span>
          </a>
        </Fragment>
      ))}
    </div>
  );

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b bg-paper/90 backdrop-blur-md transition-colors supports-[backdrop-filter]:bg-paper/80 ${
          scrolled || open ? 'border-rule' : 'border-transparent'
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-3">
          <Link href={`/${locale}`} aria-label={name} className="group flex min-h-11 shrink-0 items-center gap-2 text-[0.9375rem] font-medium tracking-[-0.01em] whitespace-nowrap">
            <span aria-hidden="true" className="size-2 bg-ink transition-colors group-hover:bg-signal" />
            <span>
              João <span className="max-[439px]:hidden">Pedro </span>Sanches
            </span>
          </Link>

          <div className="flex items-center gap-2 md:gap-8">
            <nav aria-label={labels.menu.label} className="hidden md:block">
              <ul className="flex items-center gap-7 text-[0.9375rem]">
                {navLinks.map((l) => (
                  <li key={l.id}>
                    <Link
                      href={l.href}
                      aria-current={current === l.id ? 'location' : undefined}
                      className={`relative inline-flex min-h-11 items-center transition-colors ${
                        current === l.id ? 'text-ink' : 'text-ink-2 hover:text-ink'
                      }`}
                    >
                      {l.text}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 bottom-2 h-px origin-left bg-signal transition-transform duration-500 ease-out-soft ${
                          current === l.id ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {languageSwitch}

            <button
              ref={menuButton}
              type="button"
              className="label inline-flex min-h-11 items-center gap-2 pl-2 text-ink md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span aria-hidden="true" className="relative block h-2.5 w-4">
                <span className={`absolute left-0 block h-px w-4 bg-ink transition-transform duration-300 ${open ? 'top-1 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 block h-px w-4 bg-ink transition-transform duration-300 ${open ? 'top-1 -rotate-45' : 'top-2'}`} />
              </span>
              <span className="max-[379px]:sr-only">{open ? labels.menu.close : labels.menu.open}</span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={panel}
        id="mobile-menu"
        data-open={open}
        inert={!open}
        className="menu-panel fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-paper md:hidden"
      >
        <nav aria-label={labels.menu.label} className="shell pt-6 pb-10">
          <ol className="border-t border-rule">
            {navLinks.map((l, i) => (
              <li key={l.id} className="border-b border-rule">
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={current === l.id ? 'location' : undefined}
                  className="flex min-h-16 items-baseline gap-4 py-4 font-serif text-4xl tracking-[-0.02em]"
                >
                  <span className="label w-6 text-signal">0{i + 1}</span>
                  {l.text}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </>
  );
}
