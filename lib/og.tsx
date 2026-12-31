import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

/** Shared Open Graph card: same colours as the site. */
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
          background: '#f7f9f8',
          color: '#0e1f1b',
          padding: '72px 80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 24, color: '#56665f' }}>
          {kicker}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: title.length > 18 ? 96 : 128, lineHeight: 0.95, letterSpacing: -4 }}>{title}</div>
          <div style={{ display: 'flex', marginTop: 40, height: 2, width: '100%', background: '#d0dbd6' }}>
            <div style={{ display: 'flex', width: '42%', height: 2, background: '#00704f' }} />
          </div>
          <div style={{ display: 'flex', marginTop: 32, fontSize: 34, lineHeight: 1.3, color: '#394a45', maxWidth: 980 }}>{subtitle}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
