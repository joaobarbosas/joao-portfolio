'use client';

import { useEffect, useRef, useState } from 'react';

export function CopyEmail({ email, label, copy, copied }: { email: string; label: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setDone(false), 2200);
    } catch {
      // Clipboard can be blocked (permissions, insecure context); the mailto link remains available.
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={label}
      className="label inline-flex min-h-11 items-center gap-2 border border-rule-strong px-3 transition-colors hover:border-ink hover:text-ink"
    >
      <span aria-hidden="true" className={done ? 'text-signal' : undefined}>
        {done ? '✓' : '⧉'}
      </span>
      <span aria-live="polite">{done ? copied : copy}</span>
    </button>
  );
}
