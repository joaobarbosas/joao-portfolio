'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { Bridge } from './bridge';

const copy = {
  en: { pause: 'Pause animation', play: 'Play animation' },
  pt: { pause: 'Pausar animação', play: 'Retomar animação' },
};

/** A day passing over the Hercílio Luz bridge. Decorative, CSS only (see "Sky" in globals.css). */
export function Sky({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);
  return (
    <>
      <div className={paused ? 'sky paused' : 'sky'} aria-hidden="true">
        <span className="sun" />
        <span className="moon" />
        <Bridge />
      </div>
      <div className="page under-sky">
        <button type="button" onClick={() => setPaused((p) => !p)}>
          {paused ? copy[locale].play : copy[locale].pause}
        </button>
        {children}
      </div>
    </>
  );
}
