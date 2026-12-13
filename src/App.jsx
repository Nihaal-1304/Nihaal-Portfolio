import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import HeroWebCanvas from './components/HeroWebCanvas';
import WebShooterOverlay from './components/WebShooterOverlay';
import SpiderEntryIntro from './components/SpiderEntryIntro';
import NavbarHUD from './components/NavbarHUD';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';

export default function App() {
  const [webShooterOn, setWebShooterOn] = useState(true);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="hud-grid-bg" style={{ position: 'relative', minHeight: '100vh' }}>
      <SpiderEntryIntro />
      <HeroWebCanvas />
      <WebShooterOverlay enabled={webShooterOn} />

      {/* Subtle comic halftone ambient layer */}
      <div
        className="halftone-overlay"
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 1,
          opacity: 0.45,
        }}
      />

      <NavbarHUD
        webShooterOn={webShooterOn}
        onToggleWebShooter={() => setWebShooterOn((prev) => !prev)}
      />

      <main style={{ position: 'relative', zIndex: 2 }}>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>

      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Swing back to top"
          title="Back to top"
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 55,
            width: 46,
            height: 46,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #ff1e42, #991b1b)',
            border: '1px solid rgba(255,255,255,0.28)',
            color: '#fff',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
            boxShadow: '0 0 24px rgba(255, 30, 66, 0.5)',
          }}
        >
          <ArrowUp size={20} />
        </button>
      )}

      <footer
        style={{
          position: 'relative',
          zIndex: 2,
          borderTop: '1px solid rgba(255, 30, 66, 0.24)',
          background: 'rgba(4, 6, 12, 0.92)',
          padding: '24px',
        }}
      >
        <div
          style={{
            maxWidth: 1220,
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <a
            href="#home"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              textDecoration: 'none',
              color: '#fff',
              fontFamily: 'var(--font-display)',
              fontSize: '1.2rem',
              letterSpacing: '0.06em',
            }}
          >
            <span
              style={{
                padding: '3px 7px',
                borderRadius: 7,
                background: 'linear-gradient(135deg, #ff1e42, #7f1d1d)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
              }}
            >
              &lt;N&gt;
            </span>
            Nihaal<span style={{ color: 'var(--spider-red)' }}>.Dev</span>
          </a>

          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
            }}
          >
            Designed &amp; built by Nihaal · 2026
          </div>

          <a
            href="#home"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: 'var(--spider-blue)',
              textDecoration: 'none',
            }}
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
