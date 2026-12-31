'use client';

import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { land, stars } from '@/lib/bridge-drawing';
import { BridgeDrawing } from './bridge-svg';
import { Icon } from './icon';

const copy = {
  en: { pause: 'Pause animation', play: 'Resume animation' },
  pt: { pause: 'Pausar animação', play: 'Retomar animação' },
};

/**
 * A slow day over the bridge. Every moving part animates only opacity or transform
 * (keyframes in styles/scene.css), and stops while the scene is off screen.
 */
export function Scene({ locale }: { locale: Locale }) {
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current) return;
    const seen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    seen.observe(root.current);
    return () => seen.disconnect();
  }, []);

  return (
    <>
      <div className="scene" data-still={paused || !visible || undefined} ref={root} aria-hidden="true">
        <div className="sky">
          <i className="light night" />
          <svg className="stars" width="100%" height="100%">
            {stars.map(([x, y, r, o], i) => (
              <circle key={i} cx={`${x}%`} cy={`${y}%`} r={r} opacity={o} />
            ))}
          </svg>
          <i className="light twilight" />
          <i className="light dawn" />
          <i className="light day" />
          <i className="light dusk" />
          <i className="clouds" />
          <div className="bodies">
            <i className="body sun" />
            <i className="body moon" />
          </div>
          <svg className="bridge hills" viewBox="0 0 821 112">
            <path className="far" d={land.far} />
            <path className="near" d={land.near} />
          </svg>
        </div>
        <div className="water">
          <i className="light night" />
          <i className="light twilight" />
          <i className="light dawn" />
          <i className="light day" />
          <i className="light dusk" />
          <i className="glitter from-sun" />
          <i className="glitter from-moon" />
          <div className="reflection">
            <BridgeDrawing className="iron" />
            <BridgeDrawing className="lit" lamps />
          </div>
        </div>
        <div className="span">
          <BridgeDrawing className="iron" />
          <BridgeDrawing className="lit" lamps />
          <svg className="bridge shore" viewBox="0 0 821 112">
            <path d={land.shore} />
          </svg>
        </div>
      </div>
      <button
        type="button"
        className="scene-toggle"
        aria-label={paused ? copy[locale].play : copy[locale].pause}
        onClick={() => setPaused((p) => !p)}
      >
        <Icon name={paused ? 'play' : 'pause'} />
      </button>
    </>
  );
}
