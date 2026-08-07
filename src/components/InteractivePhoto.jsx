import React, { useState } from 'react';

export default function InteractivePhoto() {
  const photoUrl = '/photo.png';
  const [transformStyle, setTransformStyle] = useState('');

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateX = (-y / rect.height) * 12;
    const rotateY = (x / rect.width) * 12;
    setTransformStyle(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`);
  };

  const handleMouseLeave = () => {
    setTransformStyle('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {/* Static Photo Frame Container */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          position: 'relative',
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          padding: '5px',
          background: 'linear-gradient(135deg, var(--amber) 0%, var(--teal) 100%)',
          boxShadow: '0 12px 36px var(--amber-glow)',
          transition: 'transform 0.15s ease-out, box-shadow 0.3s ease',
          transform: transformStyle,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            overflow: 'hidden',
            backgroundColor: 'var(--bg-card)',
            position: 'relative',
          }}
        >
          <img
            src={photoUrl}
            alt="Atharva Lingayat"
            onError={(e) => {
              // Fallback avatar SVG if local image missing
              e.target.style.display = 'none';
            }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>

        {/* Live Status Pulse Badge */}
        <div
          style={{
            position: 'absolute',
            bottom: '6px',
            right: '6px',
            backgroundColor: 'var(--bg-dark)',
            border: '2px solid var(--amber)',
            borderRadius: '20px',
            padding: '3px 10px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
          }}
        >
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#22c55e',
              boxShadow: '0 0 8px #22c55e',
            }}
          />
          <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--text-main)', fontWeight: 600 }}>
            OPEN FOR ROLES
          </span>
        </div>
      </div>
    </div>
  );
}
