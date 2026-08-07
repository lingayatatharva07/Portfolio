import React, { useState, useEffect } from 'react';

export default function IntroLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Smoother, deliberate timing for ~3.2 second intro screen display
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsFading(true);
            setTimeout(() => {
              if (onComplete) onComplete();
            }, 650);
          }, 500); // Hold at 100% for 0.5s so user sees full completion
          return 100;
        }
        // Increment smoothly by 4-9% every 110ms (~2.7s total load fill)
        const next = prev + Math.floor(Math.random() * 6) + 4;
        return Math.min(next, 100);
      });
    }, 110);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#070a10',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: isFading ? 0 : 1,
        transition: 'opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1)',
        pointerEvents: isFading ? 'none' : 'auto',
      }}
    >
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        {/* Spinning Outer Ring Aura */}
        <div
          style={{
            position: 'absolute',
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            border: '2px dashed var(--amber)',
            animation: 'spinRing 5s linear infinite',
            opacity: 0.65,
          }}
        />

        {/* 3D Spinning Monogram Logo Emblem */}
        <div
          style={{
            width: '108px',
            height: '108px',
            borderRadius: '30px',
            background: 'linear-gradient(135deg, var(--amber) 0%, var(--teal) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 50px var(--amber-glow)',
            padding: '3px',
            animation: 'logoSpin 2.5s ease-in-out infinite alternate',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: '#070a10',
              borderRadius: '27px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: '34px',
              color: 'var(--amber)',
              letterSpacing: '1px',
            }}
          >
            &lt;AL/&gt;
          </div>
        </div>

        {/* Progress Percentage Indicator */}
        <div
          style={{
            marginTop: '32px',
            fontFamily: 'var(--font-mono)',
            fontSize: '15px',
            color: 'var(--teal)',
            fontWeight: 600,
            letterSpacing: '3px',
          }}
        >
          {progress}%
        </div>
      </div>

      <style>{`
        @keyframes logoSpin {
          0% {
            transform: perspective(600px) rotateY(0deg) scale(0.94);
          }
          50% {
            transform: perspective(600px) rotateY(180deg) scale(1.06);
          }
          100% {
            transform: perspective(600px) rotateY(360deg) scale(0.94);
          }
        }
        @keyframes spinRing {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
