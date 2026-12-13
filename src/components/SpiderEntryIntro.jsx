import React, { useEffect, useState } from 'react';

const spokes = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2;
  return { x: 50 + 90 * Math.cos(a), y: 50 + 90 * Math.sin(a) };
});
const rings = Array.from({ length: 8 }, (_, k) =>
  Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    const r = (k + 1) * 6.5;
    return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ')
);
const burst = Array.from({ length: 24 }, (_, i) => {
  const a = (i / 24) * Math.PI * 2;
  const r = i % 2 ? 26 : 46;
  return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
}).join(' ');
const legs = [-1, 1].flatMap((s) => [-5, -2, 2, 5].map((y) => ({ x: s * 7, y })));

/* Spider drops on a thread, a web draws itself, THWIP burst, title slams in, iris-out reveals the site. */
export default function SpiderEntryIntro() {
  const [phase, setPhase] = useState(
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 2 : 0
  );

  useEffect(() => {
    document.body.style.overflow = phase === 2 ? '' : 'hidden';
    if (phase === 2) return undefined;
    const t = setTimeout(() => setPhase(phase + 1), phase === 0 ? 4200 : 850);
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === 2) return null;

  return (
    <div className={`entry-intro${phase === 1 ? ' entry-out' : ''}`} role="presentation">
      <svg className="entry-web" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {spokes.map((p, i) => (
          <line key={i} className="entry-w" pathLength="1" x1="50" y1="50" x2={p.x} y2={p.y}
            style={{ animationDelay: `${0.9 + i * 0.03}s` }} />
        ))}
        {rings.map((pts, k) => (
          <polygon key={k} className="entry-w" pathLength="1" points={pts}
            style={{ animationDelay: `${1.3 + k * 0.08}s` }} />
        ))}
        <g className="entry-drop">
          <line x1="50" y1="-90" x2="50" y2="0" stroke="#fff" strokeWidth="0.3" />
          <g transform="translate(50 0)">
            <ellipse rx="3.4" ry="4.4" cy="3" fill="#ff1e42" />
            <circle r="2.4" cy="-2" fill="#00d4ff" />
            {legs.map((l, i) => (
              <line key={i} x1="0" y1="0" x2={l.x} y2={l.y} stroke="#fff" strokeWidth="0.5" />
            ))}
          </g>
        </g>
      </svg>
      <div className="entry-flash" />
      <div className="entry-burst">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <polygon points={burst} fill="#ff1e42" stroke="#fff" strokeWidth="1.5" />
        </svg>
        <span>THWIP!</span>
      </div>
      <div className="entry-title">
        <h1>NIHAAL<span>.DEV</span></h1>
        <p>ARACHNID PROTOCOL // FULL-STACK DEVELOPER</p>
      </div>
      <button type="button" className="entry-skip" onClick={() => setPhase(1)}>SKIP</button>
    </div>
  );
}
