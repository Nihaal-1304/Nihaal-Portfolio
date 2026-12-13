import React, { useEffect, useState } from 'react';
import { Crosshair, Mail, Menu, X } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function NavbarHUD({ webShooterOn, onToggleWebShooter }) {
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((window.scrollY / docHeight) * 100)) : 0;
      setScrollPct(pct);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        return { id: link.id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveId(offsets[0].id);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 60,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        background: 'rgba(5, 7, 14, 0.82)',
        borderBottom: '1px solid rgba(255, 30, 66, 0.22)',
      }}
    >
      {/* Top Web-Line Scroll Progress Bar */}
      <div
        style={{
          height: 3,
          width: `${scrollPct}%`,
          background: 'linear-gradient(90deg, #ff1e42, #00d4ff)',
          boxShadow: '0 0 12px rgba(0, 212, 255, 0.8)',
          transition: 'width 0.1s linear',
        }}
      />

      <div
        style={{
          maxWidth: 1220,
          margin: '0 auto',
          padding: '12px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        {/* Brand Emblem matching <N> Nihaal.Dev */}
        <a
          href="#home"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            textDecoration: 'none',
            color: '#fff',
          }}
        >
          <span
            style={{
              display: 'inline-grid',
              placeItems: 'center',
              padding: '5px 9px',
              borderRadius: 9,
              background: 'linear-gradient(135deg, #ff1e42, #7f1d1d)',
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              fontSize: '0.82rem',
              letterSpacing: '0.04em',
              boxShadow: '0 0 18px rgba(255, 30, 66, 0.45)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
            }}
          >
            &lt;N&gt;
          </span>
          <div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.35rem',
                letterSpacing: '0.07em',
                lineHeight: 1,
              }}
            >
              NIHAAL<span style={{ color: 'var(--spider-red)' }}>.DEV</span>
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6rem',
                color: 'var(--spider-blue)',
                letterSpacing: '0.14em',
              }}
            >
              {RESUME_DATA.profile.portfolioYearBadge}
            </div>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="desktop-nav" aria-label="Main navigation" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {NAV_LINKS.map((link) => {
            const active = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                style={{
                  textDecoration: 'none',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.76rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  padding: '8px 13px',
                  borderRadius: 999,
                  color: active ? '#ffffff' : 'var(--text-muted)',
                  background: active ? 'linear-gradient(135deg, rgba(255, 30, 66, 0.85), rgba(185, 28, 28, 0.85))' : 'transparent',
                  border: active ? '1px solid rgba(255, 100, 125, 0.55)' : '1px solid transparent',
                  boxShadow: active ? '0 0 16px rgba(255, 30, 66, 0.35)' : 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Web-Shooter Toggle & Contact Me CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            onClick={onToggleWebShooter}
            title="Toggle Interactive Web-Shooter Click Effect"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 12px',
              borderRadius: 999,
              border: webShooterOn
                ? '1px solid rgba(0, 212, 255, 0.55)'
                : '1px solid rgba(255, 255, 255, 0.15)',
              background: webShooterOn ? 'rgba(0, 212, 255, 0.14)' : 'rgba(255, 255, 255, 0.04)',
              color: webShooterOn ? '#00d4ff' : '#94a3b8',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            <Crosshair size={14} />
            <span className="hide-sm">{webShooterOn ? 'WEB: ON' : 'WEB: OFF'}</span>
          </button>

          <a
            href="#contact"
            className="hide-sm"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              padding: '8px 16px',
              borderRadius: 999,
              border: '1px solid rgba(255, 30, 66, 0.65)',
              background: 'rgba(255, 30, 66, 0.12)',
              color: '#fff',
              textDecoration: 'none',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              boxShadow: '0 0 18px rgba(255, 30, 66, 0.25)',
            }}
          >
            <Mail size={14} />
            Contact Me
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle Menu"
            style={{
              display: 'none',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.14)',
              color: '#fff',
              borderRadius: 8,
              padding: 8,
              cursor: 'pointer',
            }}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div
          style={{
            padding: '12px 24px 20px',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMenuOpen(false)}
              style={{
                textDecoration: 'none',
                color: '#f8fafc',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                padding: '10px 12px',
                borderRadius: 8,
                background: 'rgba(255,255,255,0.04)',
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 920px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
        @media (max-width: 540px) {
          .hide-sm { display: none !important; }
        }
      `}</style>
    </header>
  );
}
