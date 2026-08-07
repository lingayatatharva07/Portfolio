import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Palette } from 'lucide-react';
import { playSound } from '../utils/audio';

export default function Navbar({
  theme,
  setTheme,
  soundEnabled,
  setSoundEnabled,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['about', 'projects', 'skills', 'education', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const themes = [
    { id: 'default', label: 'Warm Amber', color: '#f59e0b' },
    { id: 'cyber', label: 'Cyberpunk', color: '#00f0ff' },
    { id: 'emerald', label: 'Emerald Matrix', color: '#10b981' },
    { id: 'midnight', label: 'Midnight Blue', color: '#6366f1' },
  ];

  const handleThemeSelect = (themeId) => {
    setTheme(themeId);
    setShowThemeMenu(false);
    playSound('pop', soundEnabled);
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 900,
        backgroundColor: scrolled ? 'var(--nav-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition: 'all 0.3s ease',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '70px' }}>
        {/* Navigation Links */}
        <div style={{ display: 'flex', gap: '28px', fontSize: '14px', fontFamily: 'var(--font-mono)' }} className="desktop-links">
          {[
            { id: 'about', label: 'about' },
            { id: 'projects', label: 'projects' },
            { id: 'skills', label: 'skills' },
            { id: 'education', label: 'education' },
            { id: 'contact', label: 'contact' },
          ].map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => playSound('click', soundEnabled)}
              style={{
                color: activeSection === link.id ? 'var(--amber)' : 'var(--text-muted)',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                borderBottom: activeSection === link.id ? '2px solid var(--amber)' : '2px solid transparent',
                paddingBottom: '4px',
              }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Sound Toggle */}
          <button
            className="btn-icon"
            onClick={() => {
              setSoundEnabled(!soundEnabled);
              playSound('pop', !soundEnabled);
            }}
            title={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          >
            {soundEnabled ? <Volume2 size={18} color="var(--amber)" /> : <VolumeX size={18} />}
          </button>

          {/* Theme Dropdown */}
          <div style={{ position: 'relative' }}>
            <button
              className="btn-icon"
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              title="Change theme palette"
            >
              <Palette size={18} />
            </button>

            {showThemeMenu && (
              <div
                style={{
                  position: 'absolute',
                  top: '48px',
                  right: 0,
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '10px',
                  padding: '8px',
                  boxShadow: '0 12px 32px rgba(0,0,0,0.6)',
                  width: '160px',
                  zIndex: 999,
                }}
              >
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => handleThemeSelect(t.id)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px',
                      borderRadius: '6px',
                      border: 'none',
                      backgroundColor: theme === t.id ? 'rgba(255,255,255,0.06)' : 'transparent',
                      color: 'var(--text-main)',
                      fontSize: '12px',
                      fontFamily: 'var(--font-mono)',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: t.color }} />
                    {t.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* CTA */}
          <a
            className="btn btn-primary"
            href="#contact"
            onClick={() => playSound('click', soundEnabled)}
            style={{ fontSize: '12px', padding: '8px 14px' }}
          >
            Let's talk
          </a>
        </div>
      </div>
    </nav>
  );
}
