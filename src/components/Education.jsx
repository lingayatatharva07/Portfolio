import React from 'react';
import { Calendar, CheckCircle2 } from 'lucide-react';
import { educationData } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">// ACADEMIC TIMELINE</div>
          <h2 className="section-title">Education & Qualifications</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px', maxWidth: '840px' }}>
          {educationData.map((item, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                padding: '24px 28px',
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                gap: '16px',
                alignItems: 'start',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--text-main)' }}>{item.institution}</h3>
                </div>
                <div style={{ fontSize: '14px', color: 'var(--amber)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>
                  {item.degree} • <span style={{ color: 'var(--teal)' }}>{item.specialization}</span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
                  {item.highlights.map((h, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: '11.5px',
                        fontFamily: 'var(--font-mono)',
                        backgroundColor: 'var(--bg-dark)',
                        border: '1px solid var(--border)',
                        color: 'var(--text-muted)',
                        padding: '3px 9px',
                        borderRadius: '4px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <CheckCircle2 size={12} color="var(--teal)" /> {h}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12.5px',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'var(--bg-dark)',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  border: '1px solid var(--border)',
                  whiteSpace: 'nowrap',
                }}
              >
                <Calendar size={13} color="var(--amber)" /> {item.period}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
