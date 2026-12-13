import React, { useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  ExternalLink,
  Eye,
  Github,
  Layers,
  X,
} from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import TiltCard3D from './TiltCard3D';

function ProjectVisual({ project }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.visualType === 'ledger') {
    const bars = [44, 72, 56, 88, 65];
    return (
      <div
        style={{
          borderRadius: 12,
          padding: 14,
          background: 'linear-gradient(145deg, #060b18, #0c172e)',
          border: '1px solid rgba(0, 212, 255, 0.25)',
          marginBottom: 18,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
            paddingBottom: 8,
            borderBottom: '1px solid rgba(255,255,255,0.07)',
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#7dd3fc' }}>
            Digital Bank Account Ledger
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: '#34d399' }}>
            ACID SAFE
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 82, padding: '4px 12px' }}>
          {bars.map((h, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${h}%`,
                borderRadius: '6px 6px 2px 2px',
                background:
                  i % 2 === 0
                    ? 'linear-gradient(180deg, #00d4ff, #1d4ed8)'
                    : 'linear-gradient(180deg, #ff1e42, #991b1b)',
                boxShadow: i % 2 === 0 ? '0 0 14px rgba(0, 212, 255, 0.35)' : '0 0 14px rgba(255, 30, 66, 0.35)',
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (project.visualType === 'hardware') {
    return (
      <div
        style={{
          borderRadius: 12,
          padding: 14,
          background: 'linear-gradient(145deg, #0b0812, #180c1c)',
          border: '1px solid rgba(255, 30, 66, 0.32)',
          marginBottom: 18,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.66rem',
              padding: '3px 8px',
              borderRadius: 6,
              background: 'rgba(0, 212, 255, 0.14)',
              border: '1px solid rgba(0, 212, 255, 0.35)',
              color: '#00d4ff',
            }}
          >
            UNO
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#e2e8f0' }}>
            SYSTEM MONITOR
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.64rem',
              color: '#fda4af',
            }}
          >
            GSM ALERT SYSTEM
          </span>
        </div>

        {/* Simulated Laser Beam Line */}
        <div
          style={{
            height: 68,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            padding: '0 8px',
          }}
        >
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: 6,
              background: 'rgba(255, 30, 66, 0.2)',
              border: '1px solid #ff1e42',
              display: 'grid',
              placeItems: 'center',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.58rem',
              color: '#fff',
            }}
          >
            TX
          </div>
          <div
            style={{
              flex: 1,
              height: 3,
              background: 'linear-gradient(90deg, #ff1e42, #ff6b81, #ff1e42)',
              boxShadow: '0 0 16px #ff1e42, 0 0 6px #ffffff',
              borderRadius: 999,
            }}
          />
          <div
            style={{
              padding: '4px 8px',
              borderRadius: 6,
              background: 'rgba(0, 212, 255, 0.12)',
              border: '1px solid rgba(0, 212, 255, 0.35)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.62rem',
              color: '#7dd3fc',
            }}
          >
            LDR + I2C LCD
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        borderRadius: 12,
        overflow: 'hidden',
        border: '1px solid rgba(255, 30, 66, 0.28)',
        marginBottom: 18,
        background: '#0a0f1f',
        height: 126,
        display: 'grid',
        placeItems: 'center',
      }}
    >
      {!imgFailed && project.previewImage ? (
        <img
          src={project.previewImage}
          alt="Foodie Hub online food ordering website preview"
          onError={() => setImgFailed(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      ) : (
        <div style={{ textAlign: 'center', padding: 14 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: '#ff1e42' }}>
            FOODIE HUB
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#7dd3fc' }}>
            REACT + SPRING BOOT + JWT + RAZORPAY
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectsSection() {
  const [activeMission, setActiveMission] = useState(null);

  return (
    <section id="projects" className="section-container">
      <div className="section-kicker">DEPLOYED OPERATIONS // PORTFOLIO</div>
      <h2 className="section-title">
        MY <span>PROJECTS</span>
      </h2>
      <p style={{ color: 'var(--text-muted)', maxWidth: 660, marginBottom: 34, lineHeight: 1.65 }}>
        A selection of projects where I applied my technical knowledge.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 24,
        }}
      >
        {RESUME_DATA.projects.map((project) => {
          const isCyan = project.accent === 'cyan';
          const accentColor = isCyan ? '#00d4ff' : '#ff1e42';

          return (
            <TiltCard3D
              key={project.id}
              glowColor={isCyan ? 'rgba(0, 212, 255, 0.25)' : 'rgba(255, 30, 66, 0.25)'}
              style={{ padding: 24, display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                {/* Visual Preview */}
                <ProjectVisual project={project} />

                {/* Codename & Tech Stack */}
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.16em',
                    color: accentColor,
                    fontWeight: 700,
                    marginBottom: 8,
                  }}
                >
                  {project.codename}
                </div>

                <h3
                  style={{
                    fontSize: '1.28rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    lineHeight: 1.3,
                    marginBottom: 10,
                  }}
                >
                  {project.title}
                </h3>

                {/* Tech Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        padding: '4px 9px',
                        borderRadius: 6,
                        background: isCyan ? 'rgba(0, 212, 255, 0.1)' : 'rgba(255, 30, 66, 0.12)',
                        border: isCyan
                          ? '1px solid rgba(0, 212, 255, 0.25)'
                          : '1px solid rgba(255, 30, 66, 0.28)',
                        color: '#f8fafc',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <p
                  style={{
                    color: '#cbd5e1',
                    fontSize: '0.92rem',
                    lineHeight: 1.62,
                    marginBottom: 14,
                  }}
                >
                  {project.summary}
                </p>

                {/* Highlights */}
                <ul
                  style={{
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 7,
                    marginBottom: 16,
                  }}
                >
                  {project.highlights.map((h) => (
                    <li
                      key={h}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 8,
                        fontSize: '0.84rem',
                        color: '#e2e8f0',
                      }}
                    >
                      <CheckCircle2
                        size={14}
                        color={accentColor}
                        style={{ flexShrink: 0, marginTop: 3 }}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {project.note && (
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      color: '#fbbf24',
                      background: 'rgba(251, 191, 36, 0.08)',
                      border: '1px solid rgba(251, 191, 36, 0.26)',
                      padding: '8px 10px',
                      borderRadius: 8,
                      marginBottom: 16,
                    }}
                  >
                    {project.note}
                  </div>
                )}

                {/* Action Links + Blueprint Button */}
                <div style={{ marginTop: 'auto', display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-hero-secondary"
                      style={{ flex: 1, justifyContent: 'center', padding: '10px 14px', fontSize: '0.76rem' }}
                    >
                      <Github size={15} /> View on GitHub
                    </a>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-hero-primary"
                      style={{ flex: 1, justifyContent: 'center', padding: '10px 14px', fontSize: '0.76rem' }}
                    >
                      <ExternalLink size={15} /> Live Demo
                    </a>
                  )}

                  {project.statusLabel && (
                    <span
                      style={{
                        flex: 1,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                        padding: '10px 14px',
                        borderRadius: 10,
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.14)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.74rem',
                        color: '#cbd5e1',
                      }}
                    >
                      <Cpu size={14} /> {project.statusLabel}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveMission(project)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 7,
                      padding: '10px 14px',
                      borderRadius: 10,
                      border: `1px solid ${accentColor}`,
                      background: isCyan ? 'rgba(0, 212, 255, 0.12)' : 'rgba(255, 30, 66, 0.14)',
                      color: '#ffffff',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    <Eye size={14} />
                    BLUEPRINT
                  </button>
                </div>
              </div>
            </TiltCard3D>
          );
        })}
      </div>

      {/* Interactive Mission Blueprint Modal */}
      {activeMission && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveMission(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            background: 'rgba(2, 4, 10, 0.84)',
            backdropFilter: 'blur(10px)',
            display: 'grid',
            placeItems: 'center',
            padding: 20,
          }}
        >
          <div
            className="hud-panel"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 680,
              width: '100%',
              padding: 30,
              background: '#0a1020',
              maxHeight: '88vh',
              overflowY: 'auto',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 16,
                marginBottom: 16,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    color: activeMission.accent === 'cyan' ? '#00d4ff' : '#ff1e42',
                    letterSpacing: '0.16em',
                    marginBottom: 6,
                  }}
                >
                  {activeMission.codename} // MISSION BLUEPRINT
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff' }}>
                  {activeMission.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveMission(null)}
                aria-label="Close Mission Blueprint"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  color: '#fff',
                  borderRadius: 8,
                  padding: 8,
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>
            </div>

            <p style={{ color: '#cbd5e1', lineHeight: 1.65, marginBottom: 20 }}>
              {activeMission.summary}
            </p>

            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: '#00d4ff',
                letterSpacing: '0.14em',
                marginBottom: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Layers size={14} /> ARCHITECTURE & IMPLEMENTATION DETAILS
            </div>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 22 }}>
              {activeMission.blueprintDetails.map((item) => (
                <li
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    color: '#e2e8f0',
                    lineHeight: 1.6,
                    fontSize: '0.94rem',
                  }}
                >
                  <CheckCircle2
                    size={17}
                    color={activeMission.accent === 'cyan' ? '#00d4ff' : '#ff1e42'}
                    style={{ flexShrink: 0, marginTop: 3 }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {activeMission.githubUrl && (
                <a
                  href={activeMission.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-hero-secondary"
                >
                  <Github size={15} /> View on GitHub
                </a>
              )}
              {activeMission.liveDemoUrl && (
                <a
                  href={activeMission.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-hero-primary"
                >
                  <ExternalLink size={15} /> Open Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
