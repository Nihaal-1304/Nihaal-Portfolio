import React from 'react';
import { ArrowRight, FileDown, Mail, Sparkles } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export default function HeroSection() {
  const { profile, heroTechPills } = RESUME_DATA;

  return (
    <section
      id="home"
      className="section-container"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: 118,
        paddingBottom: 64,
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: 36,
          alignItems: 'center',
        }}
      >
        {/* Hero content (right side intentionally left empty) */}
        <div style={{ maxWidth: 700 }}>
          {/* Eyebrow Badge */}
          <div className="section-kicker" style={{ marginBottom: 18 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'var(--spider-red)',
                boxShadow: '0 0 10px var(--spider-red)',
              }}
            />
            <span>{profile.greeting} 👋</span>
          </div>

          {/* Main Name + Heroic Role Heading */}
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.9rem',
              letterSpacing: '0.18em',
              color: 'var(--spider-blue)',
              textTransform: 'uppercase',
              marginBottom: 8,
            }}
          >
            {profile.name}
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3rem, 6.4vw, 5rem)',
              lineHeight: 0.96,
              letterSpacing: '0.03em',
              color: '#ffffff',
              marginBottom: 14,
            }}
          >
            <span className="hero-glitch">
              Aspiring <span style={{ color: 'var(--spider-red)' }}>Full Stack</span> Developer
            </span>
          </h1>

          <p
            style={{
              fontSize: '1.18rem',
              fontWeight: 600,
              color: '#e2e8f0',
              marginBottom: 14,
              paddingBottom: 14,
              borderBottom: '1px solid rgba(0, 212, 255, 0.28)',
              maxWidth: 520,
            }}
          >
            {profile.tagline}
          </p>

          <p
            style={{
              color: '#cbd5e1',
              lineHeight: 1.7,
              fontSize: '0.98rem',
              maxWidth: 580,
              marginBottom: 22,
            }}
          >
            {profile.bio}
          </p>

          {/* 12 Tech Skill Pills */}
          <div
            aria-label="Technology skills"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 8,
              marginBottom: 28,
            }}
          >
            {heroTechPills.map((tech, idx) => (
              <span
                key={tech}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  padding: '6px 12px',
                  borderRadius: 999,
                  background: idx % 2 === 0 ? 'rgba(255, 30, 66, 0.1)' : 'rgba(0, 212, 255, 0.08)',
                  border:
                    idx % 2 === 0
                      ? '1px solid rgba(255, 30, 66, 0.32)'
                      : '1px solid rgba(0, 212, 255, 0.3)',
                  color: '#f8fafc',
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* 3 Action Buttons: Explore Projects, Get in Touch, Download My Resume */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 22 }}>
            <a href="#projects" className="btn-hero-primary">
              Explore Projects <ArrowRight size={17} />
            </a>
            <a href="#contact" className="btn-hero-secondary">
              <Mail size={16} /> Get in Touch
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              download="Mohammed-Nihaal-Resume.pdf"
              className="btn-hero-secondary"
              style={{
                borderColor: 'rgba(255, 30, 66, 0.45)',
                color: '#fda4af',
                background: 'rgba(255, 30, 66, 0.08)',
              }}
            >
              <FileDown size={16} /> Download My Resume
            </a>
          </div>

          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.18em',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Sparkles size={13} color="#ff1e42" />
            <span>{profile.portfolioYearBadge}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
