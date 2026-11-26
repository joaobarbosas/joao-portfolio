import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

/** Shared Open Graph card: paper, ink and the signal rule from the hero. */
export function ogCard({ kicker, title, subtitle }: { kicker: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#f3f0e9',
          color: '#191714',
          padding: '72px 80px',
          fontFamily: 'serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 24, letterSpacing: 2, textTransform: 'uppercase', color: '#69645b', fontFamily: 'monospace' }}>
          {kicker}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: title.length > 18 ? 96 : 128, lineHeight: 0.95, letterSpacing: -4 }}>{title}</div>
          <div style={{ display: 'flex', marginTop: 40, height: 2, width: '100%', background: '#d5cfc3' }}>
            <div style={{ display: 'flex', width: '42%', height: 2, background: '#c2361c' }} />
          </div>
          <div style={{ display: 'flex', marginTop: 32, fontSize: 34, lineHeight: 1.3, color: '#47433c', maxWidth: 980 }}>{subtitle}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
