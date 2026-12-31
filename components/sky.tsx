'use client';

import { useEffect, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { Bridge } from './bridge';

const copy = {
  en: { label: 'Time of day in Florianópolis', here: 'in Florianópolis', hint: 'Drag the sun', hintMoon: 'Drag the moon', back: 'Back to now' },
  pt: { label: 'Hora em Florianópolis', here: 'em Floripa', hint: 'Arrasta o sol', hintMoon: 'Arrasta a lua', back: 'Voltar pra agora' },
};

const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

/** The sky over the bridge, at the current time in Florianópolis. Dragging changes the hour and the page colours. */
export function Sky({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const t = copy[locale];
  const [now, setNow] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(window.__skyNow());
    const first = window.setTimeout(tick, 0);
    const every = window.setInterval(tick, 15000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(every);
    };
  }, []);

  const minutes = picked ?? now;
  const sky = minutes === null ? null : window.__sky(minutes);
  const phase = sky?.phase;

  useEffect(() => {
    if (phase) document.documentElement.dataset.sky = phase;
  }, [phase]);

  return (
    <>
      <div className="sky">
        {minutes !== null && sky && (
          <span className="sun" style={{ left: `${(minutes / 1439) * 100}%`, bottom: `${20 + sky.height * 58}%` }} />
        )}
        <Bridge />
        <input
          type="range"
          min={0}
          max={1439}
          step={1}
          value={minutes ?? 720}
          onChange={(e) => setPicked(Number(e.target.value))}
          aria-label={t.label}
          aria-valuetext={minutes === null ? undefined : clock(minutes)}
        />
      </div>
      <div className="page under-sky">
        <p>
          {minutes !== null && (
            <>
              <time>{clock(minutes)}</time> {t.here}.{' '}
              {picked === null ? (
                <span className="hint">{phase === 'night' ? t.hintMoon : t.hint}.</span>
              ) : (
                <button type="button" onClick={() => setPicked(null)}>
                  {t.back}
                </button>
              )}
            </>
          )}
        </p>
        {children}
      </div>
    </>
  );
}
