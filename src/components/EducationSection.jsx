import React from 'react';
import {
  Award,
  BookOpen,
  Cloud,
  ExternalLink,
  GraduationCap,
  Heart,
  Keyboard,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import TiltCard3D from './TiltCard3D';

const CERT_ICON_MAP = {
  spark: Sparkles,
  cloud: Cloud,
  keyboard: Keyboard,
};

const ACTIVITY_ICON_MAP = {
  star: Star,
  heart: Heart,
  trophy: Trophy,
};

export default function EducationSection() {
  return (
    <>
      {/* Education Section */}
      <section id="education" className="section-container" style={{ paddingBottom: 42 }}>
        <div className="section-kicker">ACADEMIC FOUNDATION</div>
        <h2 className="section-title">
          EDU<span>CATION</span>
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 26 }}>
          {RESUME_DATA.education.map((edu, idx) => {
            const Icon = idx === 0 ? GraduationCap : BookOpen;
            const isCyan = idx === 1;
            const accentHex = isCyan ? '#00d4ff' : '#ff1e42';

            return (
              <TiltCard3D
                key={edu.degree}
                glowColor={isCyan ? 'rgba(0, 212, 255, 0.2)' : 'rgba(255, 30, 66, 0.2)'}
                style={{ padding: '22px 24px' }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 16,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        display: 'grid',
                        placeItems: 'center',
                        background: isCyan ? 'rgba(0, 212, 255, 0.12)' : 'rgba(255, 30, 66, 0.14)',
                        border: `1px solid ${accentHex}`,
                        color: accentHex,
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={22} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          letterSpacing: '0.14em',
                          color: 'var(--spider-blue)',
                          marginBottom: 4,
                        }}
                      >
                        {edu.period}
                      </div>
                      <h3 style={{ fontSize: '1.14rem', fontWeight: 700, color: '#fff', marginBottom: 3 }}>
                        {edu.degree}
                      </h3>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        {edu.institution}
                      </div>
                    </div>
                  </div>

                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: '#ffffff',
                      background: isCyan ? 'rgba(0, 212, 255, 0.16)' : 'rgba(255, 30, 66, 0.2)',
                      border: `1px solid ${accentHex}`,
                      padding: '6px 14px',
                      borderRadius: 999,
                    }}
                  >
                    {edu.score}
                  </span>
                </div>
              </TiltCard3D>
            );
          })}
        </div>
      </section>

      {/* Side-by-Side Certifications & Activities Section */}
      <section id="certifications" className="section-container" style={{ paddingTop: 42 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: 24,
          }}
        >
          {/* Left Panel: Certifications */}
          <TiltCard3D glowColor="rgba(0, 212, 255, 0.2)" style={{ padding: 28 }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.16em',
                color: 'var(--spider-blue)',
                marginBottom: 8,
              }}
            >
              LEARNING & DEVELOPMENT
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2.2rem',
                letterSpacing: '0.04em',
                color: '#fff',
                marginBottom: 20,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <Award size={24} color="#00d4ff" /> CERTIFICATIONS
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {RESUME_DATA.certifications.map((cert) => {
                const Icon = CERT_ICON_MAP[cert.iconType] || Sparkles;
                return (
                  <div
                    key={cert.title}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 14,
                      padding: 14,
                      borderRadius: 12,
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 10,
                        background: 'rgba(0, 212, 255, 0.12)',
                        border: '1px solid rgba(0, 212, 255, 0.35)',
                        display: 'grid',
                        placeItems: 'center',
                        color: '#00d4ff',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginBottom: 4 }}>
                        {cert.title}
                      </h3>
                      <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                        {cert.subtitle}
                      </div>
                      {cert.linkUrl && (
                        <a
                          href={cert.linkUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                            marginTop: 7,
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.75rem',
                            color: '#00d4ff',
                            textDecoration: 'none',
                          }}
                        >
                          {cert.linkLabel} <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </TiltCard3D>

          {/* Right Panel: Activities */}
          <TiltCard3D glowColor="rgba(255, 30, 66, 0.2)" style={{ padding: 28 }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.16em',
                color: 'var(--spider-red)',
                marginBottom: 8,
              }}
            >
              BEYOND THE CLASSROOM
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2.2rem',
                letterSpacing: '0.04em',
                color: '#fff',
                marginBottom: 20,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <Star size={24} color="#ff1e42" /> ACTIVITIES
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {RESUME_DATA.activities.map((act) => {
                const Icon = ACTIVITY_ICON_MAP[act.iconType] || Star;
                return (
                  <div
                    key={act.title}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 14,
                      padding: 14,
                      borderRadius: 12,
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 10,
                        background: 'rgba(255, 30, 66, 0.14)',
                        border: '1px solid rgba(255, 30, 66, 0.4)',
                        display: 'grid',
                        placeItems: 'center',
                        color: '#ff1e42',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginBottom: 4 }}>
                        {act.title}
                      </h3>
                      <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                        {act.subtitle}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </TiltCard3D>
        </div>
      </section>
    </>
  );
}
