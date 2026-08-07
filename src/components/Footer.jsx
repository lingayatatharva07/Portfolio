import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        padding: '40px 0',
        borderTop: '1px solid var(--border)',
        backgroundColor: 'var(--bg-dark)',
        color: 'var(--text-muted)',
        fontSize: '13px',
        fontFamily: 'var(--font-mono)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <div>
          © {new Date().getFullYear()} {personalInfo.name} — Designed & Built with React & Java Full Stack mindset.
        </div>

        <div>
          <button
            className="btn-icon"
            onClick={scrollToTop}
            style={{ width: '36px', height: '36px' }}
            title="Scroll to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
