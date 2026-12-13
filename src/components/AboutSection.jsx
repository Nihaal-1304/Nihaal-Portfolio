import React from 'react';
import { RESUME_DATA } from '../data/resumeData';
import TiltCard3D from './TiltCard3D';

export default function AboutSection() {
  const { about } = RESUME_DATA;

  return (
    <section id="about" className="section-container">
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 28 }}>
        <div style={{ height: 1, flex: 1, background: 'linear-gradient(90deg, transparent, rgba(255, 30, 66, 0.5))' }} />
        <h2 className="section-title" style={{ marginBottom: 0 }}>
          ABOUT <span>ME</span>
        </h2>
        <div style={{ height: 1, flex: 1, background: 'linear-gradient(90deg, rgba(0, 212, 255, 0.5), transparent)' }} />
      </div>

      <TiltCard3D glowColor="rgba(0, 212, 255, 0.22)" style={{ padding: '32px 28px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'auto 1fr',
            gap: 28,
            alignItems: 'center',
          }}
          className="about-grid"
        >
          {/* Left Symbol Tile */}
          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: 20,
              background: 'linear-gradient(135deg, rgba(255, 30, 66, 0.22), rgba(0, 212, 255, 0.16))',
              border: '1px solid rgba(255, 30, 66, 0.45)',
              display: 'grid',
              placeItems: 'center',
              boxShadow: '0 0 30px rgba(255, 30, 66, 0.22)',
              fontFamily: 'var(--font-mono)',
              fontSize: '2.2rem',
              fontWeight: 700,
              color: '#ffffff',
              textShadow: '-2px 0 #00d4ff, 2px 0 #ff1e42',
            }}
          >
            &lt;/&gt;
          </div>

          {/* Right Narrative */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                letterSpacing: '0.18em',
                color: 'var(--spider-blue)',
                marginBottom: 8,
              }}
            >
              {about.kicker}
            </div>
            <h3
              style={{
                fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: 14,
              }}
            >
              {about.heading}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {about.paragraphs.map((text) => (
                <p key={text} style={{ color: '#cbd5e1', lineHeight: 1.72, fontSize: '0.98rem' }}>
                  {text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </TiltCard3D>

      <style>{`
        @media (max-width: 680px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
