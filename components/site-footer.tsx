import { Arrow } from './arrow';
import { site } from '@/lib/site';

export function SiteFooter({ built, top }: { built: string; top: string }) {
  return (
    <footer className="border-t border-rule">
      <div className="shell flex flex-col gap-4 py-8 text-sm text-ink-3 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. <span className="block sm:inline">{built}</span>
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a className="link inline-flex min-h-11 items-center gap-1" href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub <Arrow dir="up-right" />
          </a>
          <a className="link inline-flex min-h-11 items-center gap-1" href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <Arrow dir="up-right" />
          </a>
          <a className="link inline-flex min-h-11 items-center gap-1" href="#top">
            {top} <Arrow dir="up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
