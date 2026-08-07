import React, { useState, useEffect } from 'react';
import { Code2, BarChart2, Database, Terminal } from 'lucide-react';

export default function BackgroundAvatar() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      style={{
        position: 'relative',
        width: '320px',
        height: '320px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Background Glow Ring */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--amber-glow) 0%, var(--teal-glow) 60%, transparent 80%)',
          filter: 'blur(30px)',
          opacity: 0.8,
          transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`,
          transition: 'transform 0.2s ease-out',
        }}
      />

      {/* Outer Orbiting Tech Nodes */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          transform: `rotate(${mousePos.x * 2}deg)`,
          transition: 'transform 0.3s ease-out',
        }}
      >
        <div className="orbit-icon icon-1"><Code2 size={16} color="var(--amber)" /></div>
        <div className="orbit-icon icon-2"><BarChart2 size={16} color="var(--teal)" /></div>
        <div className="orbit-icon icon-3"><Database size={16} color="var(--amber)" /></div>
        <div className="orbit-icon icon-4"><Terminal size={16} color="var(--teal)" /></div>
      </div>

      {/* Central Interactive Developer Avatar Vector */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '260px',
          height: '260px',
          borderRadius: '50%',
          border: '2px solid var(--amber)',
          background: 'linear-gradient(135deg, rgba(19, 25, 36, 0.95) 0%, rgba(11, 15, 23, 0.95) 100%)',
          boxShadow: '0 16px 40px var(--amber-glow)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
          transition: 'transform 0.15s ease-out',
        }}
      >
        {/* SVG Developer Vector Graphic */}
        <svg width="180" height="180" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Workstation Screen Glow */}
          <rect x="25" y="30" width="70" height="45" rx="6" fill="#162032" stroke="var(--amber)" strokeWidth="1.5" />
          
          {/* Animated Code Bars inside Monitor */}
          <line x1="32" y1="42" x2="65" y2="42" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" />
          <line x1="32" y1="49" x2="55" y2="49" stroke="var(--amber)" strokeWidth="2" strokeLinecap="round" />
          <line x1="32" y1="56" x2="75" y2="56" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" />
          
          {/* Stack Icons */}
          <rect x="80" y="50" width="3" height="12" fill="var(--amber)" />
          <rect x="85" y="44" width="3" height="18" fill="var(--teal)" />
          <rect x="90" y="38" width="3" height="24" fill="var(--amber)" />

          {/* Monitor Stand */}
          <path d="M55 75L65 75L67 85L53 85Z" fill="var(--border)" />
          <rect x="45" y="85" width="30" height="3" rx="1.5" fill="var(--amber)" />

          {/* Coder Head / Silhouette */}
          <circle cx="60" cy="98" r="10" fill="var(--teal)" opacity="0.85" />
          <path d="M42 118C42 108 50 106 60 106C70 106 78 108 78 118" fill="var(--amber)" opacity="0.9" />
        </svg>

        {/* Floating Role Badges */}
        <div style={{ position: 'absolute', bottom: '16px', display: 'flex', gap: '6px' }}>
          <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', padding: '2px 8px', borderRadius: '12px', background: 'rgba(245,158,11,0.2)', border: '1px solid var(--amber)', color: 'var(--amber)' }}>
            Full Stack Dev
          </span>
          <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', padding: '2px 8px', borderRadius: '12px', background: 'rgba(20,184,166,0.2)', border: '1px solid var(--teal)', color: 'var(--teal)' }}>
            Java / React
          </span>
        </div>
      </div>

      <style>{`
        .orbit-icon {
          position: absolute;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--bg-card);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.4);
        }
        .icon-1 { top: -10px; left: 50%; transform: translateX(-50%); }
        .icon-2 { bottom: -10px; left: 50%; transform: translateX(-50%); }
        .icon-3 { left: -10px; top: 50%; transform: translateY(-50%); }
        .icon-4 { right: -10px; top: 50%; transform: translateY(-50%); }
      `}</style>
    </div>
  );
}
