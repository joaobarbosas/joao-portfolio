import { bridge } from '@/lib/bridge-drawing';

const viewBox = '0 0 821 112';

/** Defines the ironwork once; every drawing on the page reuses it. */
export function BridgeDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
      <defs>
        <g id="ironwork" fill="none">
          <path strokeWidth="0.32" d={bridge.hair} />
          <path strokeWidth="0.7" d={bridge.line} />
          <path strokeWidth="1.15" d={bridge.heavy} />
          <path strokeWidth="0.2" className="mass" d={bridge.mass} />
          <path className="piers" stroke="none" d={bridge.piers} />
        </g>
        <path id="lamps" d={bridge.lights} fill="none" strokeLinecap="round" />
      </defs>
    </svg>
  );
}

export function BridgeDrawing({ className, lamps = false }: { className: string; lamps?: boolean }) {
  return (
    <svg className={`bridge ${className}`} viewBox={viewBox} aria-hidden="true">
      <use href="#ironwork" />
      {lamps && (
        <>
          <use href="#lamps" className="lamp-glow" />
          <use href="#lamps" className="lamp" />
        </>
      )}
    </svg>
  );
}
