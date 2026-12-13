import React, { useState } from 'react';
import {
  ArrowLeftRight,
  Coffee,
  Database,
  FileSpreadsheet,
  GitBranch,
  Globe,
  Layers,
  Server,
  Sparkles,
} from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import TiltCard3D from './TiltCard3D';

const SKILL_ICON_MAP = {
  Java: Coffee,
  'HTML, CSS & JS': Globe,
  'React JS': Globe,
  'SQL & MySQL': Database,
  JDBC: ArrowLeftRight,
  Hibernate: Layers,
  'Spring Boot': Server,
  GitHub: GitBranch,
  'MS Excel': FileSpreadsheet,
  'Professional Skills': Sparkles,
};

const FILTERS = [
  { id: 'all', label: 'ALL SKILLS' },
  { id: 'backend', label: 'BACKEND' },
  { id: 'frontend', label: 'FRONTEND' },
  { id: 'database', label: 'DATABASE' },
  { id: 'tools', label: 'TOOLS' },
  { id: 'soft', label: 'PROFESSIONAL' },
];

export default function SkillsSection() {
  const [filter, setFilter] = useState('all');

  const visibleSkills =
    filter === 'all'
      ? RESUME_DATA.skills
      : RESUME_DATA.skills.filter((s) => s.category === filter);

  return (
    <section id="skills" className="section-container">
      <div className="section-kicker">SUIT TECH // ARSENAL</div>
      <h2 className="section-title">
        MY <span>SKILLS</span>
      </h2>
      <p style={{ color: 'var(--text-muted)', maxWidth: 640, marginBottom: 26, lineHeight: 1.65 }}>
        Technologies and strengths I bring to my work.
      </p>

      {/* Category Filters */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 30 }}>
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              style={{
                padding: '8px 14px',
                borderRadius: 9,
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                cursor: 'pointer',
                border: active ? '1px solid var(--spider-blue)' : '1px solid rgba(255,255,255,0.12)',
                background: active ? 'rgba(0, 212, 255, 0.16)' : 'rgba(255,255,255,0.04)',
                color: active ? '#fff' : '#94a3b8',
              }}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* 10 Skill Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 18,
        }}
      >
        {visibleSkills.map((skill) => {
          const Icon = SKILL_ICON_MAP[skill.name] || Sparkles;
          const isCyan = skill.accent === 'cyan';
          const accentHex = isCyan ? '#00d4ff' : '#ff1e42';

          return (
            <TiltCard3D
              key={skill.name}
              glowColor={isCyan ? 'rgba(0, 212, 255, 0.22)' : 'rgba(255, 30, 66, 0.22)'}
              style={{ padding: 22 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 11,
                    display: 'grid',
                    placeItems: 'center',
                    background: isCyan ? 'rgba(0, 212, 255, 0.12)' : 'rgba(255, 30, 66, 0.14)',
                    border: `1px solid ${accentHex}`,
                    color: accentHex,
                    flexShrink: 0,
                  }}
                >
                  <Icon size={19} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.06rem', fontWeight: 700, color: '#fff' }}>{skill.name}</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>
                    {skill.subtitle}
                  </p>
                </div>
              </div>

              <div
                style={{
                  height: 6,
                  borderRadius: 999,
                  background: 'rgba(255, 255, 255, 0.08)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${skill.level}%`,
                    height: '100%',
                    borderRadius: 999,
                    background: isCyan
                      ? 'linear-gradient(90deg, #2563eb, #00d4ff)'
                      : 'linear-gradient(90deg, #991b1b, #ff1e42)',
                    boxShadow: `0 0 10px ${accentHex}`,
                  }}
                />
              </div>
            </TiltCard3D>
          );
        })}
      </div>
    </section>
  );
}
