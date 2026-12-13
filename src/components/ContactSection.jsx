import React, { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import TiltCard3D from './TiltCard3D';

export default function ContactSection() {
  const { profile, contact } = RESUME_DATA;
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(profile.email).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTransmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Signal from ${formState.name || 'Recruiter'}`);
    const body = encodeURIComponent(
      `Sender: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 4000);
  };

  return (
    <section id="contact" className="section-container" style={{ paddingBottom: 110 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 24,
        }}
      >
        {/* Reference Contact Banner Card */}
        <TiltCard3D glowColor="rgba(255, 30, 66, 0.24)" style={{ padding: 30 }}>
          <div className="section-kicker" style={{ marginBottom: 16 }}>
            {contact.kicker}
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 4.2vw, 3.2rem)',
              lineHeight: 1.02,
              color: '#ffffff',
              marginBottom: 14,
            }}
          >
            {contact.heading}{' '}
            <span style={{ color: 'var(--spider-red)' }}>{contact.highlight}</span>
          </h2>

          <p style={{ color: '#cbd5e1', lineHeight: 1.65, marginBottom: 22 }}>
            {contact.description}
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="btn-hero-primary"
            style={{ marginBottom: 24 }}
          >
            <Mail size={16} /> Send Me an Email
          </a>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                padding: '11px 14px',
                borderRadius: 10,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                <Mail size={17} color="#ff1e42" />
                <a
                  href={`mailto:${profile.email}`}
                  style={{
                    color: '#f8fafc',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    wordBreak: 'break-all',
                  }}
                >
                  {profile.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy Email"
                style={{
                  background: 'rgba(0, 212, 255, 0.12)',
                  border: '1px solid rgba(0, 212, 255, 0.35)',
                  color: '#00d4ff',
                  borderRadius: 8,
                  padding: '5px 10px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  flexShrink: 0,
                }}
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                {copied ? 'COPIED' : 'COPY'}
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '11px 14px',
                borderRadius: 10,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <Phone size={17} color="#00d4ff" />
              <a href={`tel:${profile.phone}`} style={{ color: '#f8fafc', textDecoration: 'none', fontSize: '0.9rem' }}>
                +91 {profile.phone}
              </a>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '11px 14px',
                borderRadius: 10,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <MapPin size={17} color="#ff1e42" />
              <span style={{ color: '#f8fafc', fontSize: '0.9rem' }}>{profile.location}</span>
            </div>
          </div>

          {/* GitHub & LinkedIn only (Legacy Portfolio removed) */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="btn-hero-secondary"
              style={{ padding: '10px 14px', fontSize: '0.78rem' }}
            >
              <Github size={15} /> GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-hero-secondary"
              style={{ padding: '10px 14px', fontSize: '0.78rem' }}
            >
              <Linkedin size={15} /> LinkedIn ↗
            </a>
          </div>
        </TiltCard3D>

        {/* Transmission Form */}
        <div className="hud-panel" style={{ padding: 30 }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#fff', marginBottom: 18 }}>
            Transmit Mission Inquiry
          </h3>

          <form onSubmit={handleTransmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label
                htmlFor="sender-name"
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--spider-blue)',
                  marginBottom: 6,
                }}
              >
                YOUR NAME / ORGANIZATION
              </label>
              <input
                id="sender-name"
                type="text"
                required
                placeholder="Recruiter / Hiring Team"
                value={formState.name}
                onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  borderRadius: 9,
                  background: 'rgba(5, 7, 14, 0.85)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  color: '#fff',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.92rem',
                }}
              />
            </div>

            <div>
              <label
                htmlFor="sender-email"
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--spider-blue)',
                  marginBottom: 6,
                }}
              >
                RETURN FREQUENCY (EMAIL)
              </label>
              <input
                id="sender-email"
                type="email"
                required
                placeholder="recruiter@company.com"
                value={formState.email}
                onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  borderRadius: 9,
                  background: 'rgba(5, 7, 14, 0.85)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  color: '#fff',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.92rem',
                }}
              />
            </div>

            <div>
              <label
                htmlFor="sender-msg"
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--spider-blue)',
                  marginBottom: 6,
                }}
              >
                MISSION BRIEFING
              </label>
              <textarea
                id="sender-msg"
                rows={4}
                required
                placeholder="Let's build something extraordinary together..."
                value={formState.message}
                onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                style={{
                  width: '100%',
                  padding: '11px 14px',
                  borderRadius: 9,
                  background: 'rgba(5, 7, 14, 0.85)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  color: '#fff',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.92rem',
                  resize: 'vertical',
                }}
              />
            </div>

            <button type="submit" className="btn-hero-primary" style={{ justifyContent: 'center' }}>
              <Send size={16} /> Transmit Spider-Signal
            </button>

            {sentNotice && (
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: '#34d399',
                  padding: '8px 12px',
                  borderRadius: 8,
                  background: 'rgba(16, 185, 129, 0.12)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                }}
              >
                SIGNAL ROUTED // Opening mail client to {profile.email}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
