import type { CSSProperties } from 'react';
import type { StageVisual } from '../../data/portfolio';

const d = (s: number): CSSProperties => ({ ['--d' as string]: `${s}s` });

// Seeded PRNG so the scatter looks organic but is identical every render.
const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const scatter = (n: number, seed = 1) => {
  const r = rng(seed * 7919);
  return Array.from({ length: n }, () => ({ x: 24 + r() * 400, y: 24 + r() * 250, r: r() * 22 - 11 }));
};

function Understand() {
  const dots = scatter(22);
  return (
    <>
      {dots.map((p, i) => (
        <rect key={i} className={`pop ${i % 5 === 0 ? 'o' : i % 3 === 0 ? 'b' : 'g'}`} x={p.x} y={p.y} width="30" height="20" rx="4" style={{ ...d(i * 0.04), transform: `rotate(${p.r}deg)`, transformOrigin: `${p.x + 15}px ${p.y + 10}px` }} />
      ))}
      <circle className="lens" cx="0" cy="0" r="46" />
      {['Interviews', 'Analytics', 'Goals'].map((t, i) => (
        <g key={t} className="pop" style={d(0.9 + i * 0.12)}>
          <rect x={40 + i * 140} y="306" width="112" height="26" rx="13" className="chip" />
          <text x={96 + i * 140} y="323" textAnchor="middle" className="txt">{t}</text>
        </g>
      ))}
    </>
  );
}

function Define() {
  const centers = [{ x: 120, y: 110, t: 'Friction' }, { x: 330, y: 100, t: 'Trust' }, { x: 230, y: 235, t: 'Speed' }];
  const dots = scatter(15, 3);
  return (
    <>
      {centers.map((c) => (
        <g key={c.t}>
          <circle className="halo pop" cx={c.x} cy={c.y} r="58" style={d(0.9)} />
          <text className="txt pop" x={c.x} y={c.y - 70} textAnchor="middle" style={d(1.1)}>{c.t}</text>
        </g>
      ))}
      {dots.map((p, i) => {
        const c = centers[i % 3];
        const tx = c.x + ((Math.floor(i / 3) % 3) - 1) * 28 - 15;
        const ty = c.y + ((Math.floor(i / 3) % 2) - 0.5) * 30 - 10;
        return <rect key={i} className={`mv ${i % 3 === 0 ? 'o' : 'g'}`} width="30" height="20" rx="4" style={{ ...d(0.1 + i * 0.03), ['--fx' as string]: `${p.x}px`, ['--fy' as string]: `${p.y}px`, ['--tx' as string]: `${tx}px`, ['--ty' as string]: `${ty}px` }} />;
      })}
      <g className="pop" style={d(1.4)}>
        <rect x="120" y="300" width="240" height="30" rx="15" className="chip chip--hot" />
        <text x="240" y="320" textAnchor="middle" className="txt txt--dark">How might we make it effortless?</text>
      </g>
    </>
  );
}

function Explore() {
  const cells = [{ x: 30, y: 24 }, { x: 250, y: 24 }, { x: 30, y: 170 }, { x: 250, y: 170 }];
  return (
    <>
      {cells.map((c, i) => (
        <g key={i} className="pop" style={d(i * 0.12)}>
          <rect x={c.x} y={c.y} width="200" height="130" rx="14" className={`sk ${i === 2 ? 'sk--pick' : ''}`} />
          {i === 0 && <><rect x={c.x + 16} y={c.y + 16} width="168" height="14" rx="3" className="sk__f" /><rect x={c.x + 16} y={c.y + 42} width="80" height="70" rx="6" className="sk__f" /><rect x={c.x + 106} y={c.y + 42} width="78" height="30" rx="6" className="sk__f" /><rect x={c.x + 106} y={c.y + 82} width="78" height="30" rx="6" className="sk__f" /></>}
          {i === 1 && <><circle cx={c.x + 100} cy={c.y + 52} r="30" className="sk__f" /><rect x={c.x + 40} y={c.y + 94} width="120" height="10" rx="3" className="sk__f" /><rect x={c.x + 60} y={c.y + 110} width="80" height="8" rx="3" className="sk__f" /></>}
          {i === 2 && <><rect x={c.x + 16} y={c.y + 16} width="60" height="98" rx="6" className="sk__f" /><rect x={c.x + 86} y={c.y + 16} width="98" height="44" rx="6" className="sk__f" /><rect x={c.x + 86} y={c.y + 70} width="98" height="14" rx="3" className="sk__f" /><rect x={c.x + 86} y={c.y + 94} width="60" height="20" rx="10" className="sk__o" /></>}
          {i === 3 && <><rect x={c.x + 16} y={c.y + 16} width="168" height="40" rx="6" className="sk__f" /><rect x={c.x + 16} y={c.y + 66} width="52" height="48" rx="6" className="sk__f" /><rect x={c.x + 74} y={c.y + 66} width="52" height="48" rx="6" className="sk__f" /><rect x={c.x + 132} y={c.y + 66} width="52" height="48" rx="6" className="sk__f" /></>}
        </g>
      ))}
      <g className="pop" style={d(0.9)}>
        <circle cx="130" cy="235" r="17" className="tick" /><path d="M121 235 l6 6 l12 -13" className="tickp" />
      </g>
    </>
  );
}

function Design() {
  const strokes = [
    { x: 40, y: 30, w: 400, h: 30, rx: 8 }, { x: 40, y: 76, w: 240, h: 150, rx: 12 }, { x: 296, y: 76, w: 144, h: 70, rx: 12 }, { x: 296, y: 156, w: 144, h: 70, rx: 12 },
    { x: 40, y: 242, w: 124, h: 60, rx: 10 }, { x: 178, y: 242, w: 124, h: 60, rx: 10 }, { x: 316, y: 242, w: 124, h: 60, rx: 10 },
  ];
  return (
    <>
      {strokes.map((s, i) => (
        <rect key={i} {...s} pathLength={1} className="draw" style={d(i * 0.12)} />
      ))}
      <rect x="40" y="76" width="240" height="150" rx="12" className="fill fill--o pop" style={d(1.2)} />
      <rect x="60" y="96" width="130" height="16" rx="4" className="fill fill--w pop" style={d(1.4)} />
      <rect x="60" y="120" width="90" height="10" rx="4" className="fill fill--w2 pop" style={d(1.5)} />
      <rect x="60" y="182" width="84" height="26" rx="13" className="fill fill--k pop" style={d(1.6)} />
      <rect x="296" y="76" width="144" height="70" rx="12" className="fill fill--b pop" style={d(1.35)} />
      <rect x="296" y="156" width="144" height="70" rx="12" className="fill fill--b pop" style={d(1.45)} />
    </>
  );
}

function Prototype() {
  const sx = [24, 176, 328];
  return (
    <>
      {sx.map((x, i) => (
        <g key={i} className="pop" style={d(i * 0.2)}>
          <rect x={x} y="40" width="128" height="230" rx="18" className="sk" />
          <rect x={x + 14} y="58" width="60" height="10" rx="3" className="sk__f" />
          <rect x={x + 14} y="80" width="100" height={i === 1 ? 60 : 40} rx="8" className={i === 2 ? 'sk__o' : 'sk__f'} />
          <rect x={x + 14} y={i === 1 ? 152 : 132} width="100" height="10" rx="3" className="sk__f" />
          <rect x={x + 14} y={i === 1 ? 170 : 150} width="70" height="10" rx="3" className="sk__f" />
          <rect x={x + 14} y="228" width="100" height="26" rx="13" className={i === 1 ? 'sk__o' : 'sk__f'} />
        </g>
      ))}
      <path className="link" d="M156 240 C 164 240 168 240 176 240" /><path className="link" d="M308 240 C 316 240 320 240 328 240" />
      <circle className="ripple" cx="94" cy="241" r="8" />
      <g className="pop" style={d(1)}><rect x="150" y="296" width="180" height="28" rx="14" className="chip" /><text x="240" y="315" textAnchor="middle" className="txt">Round 3 · 5 of 5 completed</text></g>
    </>
  );
}

function Deliver() {
  const sw = ['var(--c-orange)', 'var(--c-brown)', 'var(--c-ink)', 'var(--c-grey)', 'var(--c-white)'];
  return (
    <>
      {sw.map((c, i) => <circle key={i} className="pop sw" cx={64 + i * 44} cy="64" r="18" style={{ ...d(i * 0.1), fill: c }} />)}
      {[34, 26, 20, 15].map((h, i) => <rect key={i} className="pop fill fill--w" x="46" y={110 + i * 40} width={200 - i * 36} height={h / 3.2} rx="3" style={d(0.5 + i * 0.12)} />)}
      <g>
        {['Specs', 'Components', 'Tokens', 'Docs'].map((t, i) => (
          <g key={t} className="pop" style={d(0.8 + i * 0.15)}>
            <rect x="272" y={46 + i * 56} width="176" height="42" rx="21" className="chip" />
            <circle cx="296" cy={67 + i * 56} r="10" className="tick" />
            <path d={`M291 ${67 + i * 56} l4 4 l7 -8`} className="tickp" />
            <text x="318" y={72 + i * 56} className="txt txt--l">{t}</text>
          </g>
        ))}
      </g>
      <rect x="46" y="290" width="200" height="30" rx="15" className="chip chip--hot pop" style={d(1.5)} />
      <text x="146" y="310" textAnchor="middle" className="txt txt--dark pop" style={d(1.5)}>Ready to build</text>
    </>
  );
}

const map: Record<StageVisual, () => React.ReactElement> = { understand: Understand, define: Define, explore: Explore, design: Design, prototype: Prototype, deliver: Deliver };

export function StageArt({ kind }: { kind: StageVisual }) {
  const V = map[kind];
  return (
    <svg className={`sv sv--${kind}`} viewBox="0 0 480 340" role="img" aria-label={`${kind} stage illustration`}>
      <V />
    </svg>
  );
}
