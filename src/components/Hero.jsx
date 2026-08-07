import React from 'react';
import { ArrowRight, Mail, Sparkles, Github, Linkedin } from 'lucide-react';
import BackgroundAvatar from './BackgroundAvatar';
import { personalInfo } from '../data/portfolioData';
import { playSound } from '../utils/audio';

export default function Hero({ soundEnabled }) {
  return (
    <header className="hero" style={{ padding: '140px 0 90px', position: 'relative' }}>
      <div className="container hero-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '48px', alignItems: 'center' }}>
        
        {/* Left Column Text & Greeting */}
        <div>
          <div className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '16px' }}>
            <Sparkles size={14} color="var(--amber)" /> // Ramdeobaba University (RBU) MCA Graduate
          </div>

          {/* Prominent Greeting */}
          <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-mono)', color: 'var(--amber)', marginBottom: '8px', fontWeight: 600 }}>
            Hello, I am
          </h2>

          <h1
            style={{
              fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)',
              fontWeight: 700,
              lineHeight: 1.12,
              marginBottom: '16px',
            }}
          >
            Atharva Lingayat
          </h1>

          <h3 style={{ fontSize: '1.4rem', color: 'var(--teal)', fontFamily: 'var(--font-mono)', marginBottom: '22px', display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span>⚡ Full Stack Developer</span>
          </h3>

          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '540px', margin: '0 0 32px', lineHeight: 1.7 }}>
            Passionate full-stack engineer building end-to-end web applications. I specialize in crafting high-performance <strong>React frontends</strong>, robust <strong>Java Spring Boot backends</strong>, and scalable SQL database architectures.
          </p>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
            <a
              className="btn btn-primary"
              href="#projects"
              onClick={() => playSound('click', soundEnabled)}
            >
              View Work <ArrowRight size={16} />
            </a>

            <a
              className="btn btn-secondary"
              href={`mailto:${personalInfo.email}`}
              onClick={() => playSound('click', soundEnabled)}
            >
              <Mail size={16} /> Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div style={{ display: 'flex', gap: '20px', marginTop: '32px', alignItems: 'center' }}>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}
              title="GitHub Profile"
            >
              <Github size={22} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}
              title="LinkedIn Profile"
            >
              <Linkedin size={22} />
            </a>
            <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
              Nagpur, MH, India 📍
            </span>
          </div>
        </div>

        {/* Right Column Interactive Background Avatar */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <BackgroundAvatar />
        </div>

      </div>
    </header>
  );
}
