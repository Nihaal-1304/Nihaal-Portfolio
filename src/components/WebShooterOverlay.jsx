import React, { useEffect, useState } from 'react';

export default function WebShooterOverlay({ enabled }) {
  const [shots, setShots] = useState([]);

  useEffect(() => {
    if (!enabled) return undefined;

    const handleClick = (e) => {
      // Skip interactive form/button elements so clicking buttons feels clean while still firing on canvas/cards
      const id = `${Date.now()}-${Math.random()}`;
      const fromLeft = e.clientX < window.innerWidth / 2;
      const originX = fromLeft ? 24 : window.innerWidth - 24;
      const originY = window.innerHeight - 24;

      setShots((prev) => [
        ...prev.slice(-4),
        {
          id,
          originX,
          originY,
          targetX: e.clientX,
          targetY: e.clientY,
        },
      ]);

      setTimeout(() => {
        setShots((prev) => prev.filter((item) => item.id !== id));
      }, 750);
    };

    window.addEventListener('pointerdown', handleClick);
    return () => window.removeEventListener('pointerdown', handleClick);
  }, [enabled]);

  if (!enabled || shots.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 90,
      }}
    >
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="webSilkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ff1e42" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        {shots.map((shot) => (
          <g key={shot.id}>
            <line
              x1={shot.originX}
              y1={shot.originY}
              x2={shot.targetX}
              y2={shot.targetY}
              stroke="url(#webSilkGrad)"
              strokeWidth="2.2"
              strokeDasharray="100%"
              style={{ animation: 'webLineShoot 0.68s ease-out forwards' }}
            />
          </g>
        ))}
      </svg>

      {shots.map((shot) => (
        <div
          key={`burst-${shot.id}`}
          style={{
            position: 'fixed',
            left: shot.targetX,
            top: shot.targetY,
            width: 84,
            height: 84,
            animation: 'webBurstPop 0.7s ease-out forwards',
          }}
        >
          <svg viewBox="0 0 100 100" width="84" height="84">
            <g stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" fill="none">
              <line x1="50" y1="5" x2="50" y2="95" />
              <line x1="5" y1="50" x2="95" y2="50" />
              <line x1="18" y1="18" x2="82" y2="82" />
              <line x1="82" y1="18" x2="18" y2="82" />
              <polygon points="50,24 68,32 76,50 68,68 50,76 32,68 24,50 32,32" stroke="#00d4ff" />
              <polygon points="50,36 60,40 64,50 60,60 50,64 40,60 36,50 40,40" stroke="#ff1e42" />
            </g>
          </svg>
        </div>
      ))}
    </div>
  );
}
