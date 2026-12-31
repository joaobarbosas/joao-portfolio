import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { bridge, land } from './bridge-drawing';

export const ogSize = { width: 1200, height: 630 };

const iron = '#141c30';
const drawing = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="164" viewBox="0 0 821 112"><g fill="none" stroke="${iron}"><path fill="#1b2a4a" fill-opacity=".3" stroke="none" d="${land.far}"/><path fill="#17233f" fill-opacity=".42" stroke="none" d="${land.near}"/><path stroke-width=".32" d="${bridge.hair}"/><path stroke-width=".7" d="${bridge.line}"/><path stroke-width="1.15" d="${bridge.heavy}"/><path fill="${iron}" stroke-width=".2" d="${bridge.mass}"/><path fill="${iron}" stroke="none" d="${bridge.piers}"/><path fill="#0e1628" stroke="none" d="${land.shore}"/></g></svg>`;

/** Shared Open Graph card: the bridge at dusk, as on the homepage. */
export async function ogCard({ title, subtitle }: { title: string; subtitle: string }) {
  const font = await readFile(join(process.cwd(), 'app/fonts/schibsted-grotesk-600.ttf'));
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        color: '#ffffff',
        padding: '64px 72px',
        fontFamily: 'Schibsted Grotesk',
        background: 'linear-gradient(#222c4c, #40405f 38%, #88566a 57%, #ca775c 72%, #eeb072 85%, #7b5463 85.1%, #342f4d)',
      }}
    >
      <div style={{ display: 'flex', fontSize: title.length > 14 ? 92 : 112, lineHeight: 1, letterSpacing: -4 }}>{title}</div>
      <div style={{ display: 'flex', marginTop: 24, fontSize: 32, lineHeight: 1.3, maxWidth: 1000 }}>{subtitle}</div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        width={1200}
        height={164}
        src={`data:image/svg+xml;base64,${Buffer.from(drawing).toString('base64')}`}
        style={{ position: 'absolute', left: 0, bottom: 94 }}
      />
    </div>,
    { ...ogSize, fonts: [{ name: 'Schibsted Grotesk', data: font, weight: 600 }] },
  );
}
