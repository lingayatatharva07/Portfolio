import React from 'react';
import { Award, GraduationCap, Database, Code } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Primary Role', value: 'Java Dev', sub: 'Spring Boot & Microservices', icon: Code },
    { label: 'Secondary Role', value: 'Data Analyst', sub: 'SQL, Python & Dashboards', icon: Database },
    { label: 'University', value: 'RBU', sub: 'Ramdeobaba University', icon: GraduationCap },
    { label: 'Hackathon', value: 'ISRO', sub: 'Finalist & Builder', icon: Award },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">// ABOUT ATHARVA</div>
          <h2 className="section-title">Combining Java Engineering with Data Insights</h2>
        </div>

        <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center' }}>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '20px' }}>
              I'm an MCA student at <strong>Ramdeobaba University (RBU), Nagpur</strong>, specializing in Java enterprise application development and data analysis.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '24px' }}>
              As a <strong>Java Developer</strong>, I design resilient REST APIs, Spring Boot microservices, and database systems. As a <strong>Data Analyst</strong>, I clean, analyze, and visualize complex datasets using Python (Pandas/NumPy), SQL queries, and Power BI dashboards to drive data-informed decisions.
            </p>
            <div className="badge" style={{ padding: '6px 14px', fontSize: '13px' }}>
              🎯 Driven by structured code architecture & quantitative data analysis.
            </div>
          </div>

          {/* Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {stats.map((st, idx) => {
              const Icon = st.icon;
              return (
                <div
                  key={idx}
                  className="glass-card"
                  style={{ padding: '22px 18px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}
                >
                  <Icon size={22} color="var(--amber)" style={{ marginBottom: '10px' }} />
                  <div style={{ fontSize: '1.35rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--text-main)' }}>
                    {st.value}
                  </div>
                  <div style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--amber)', marginTop: '2px' }}>
                    {st.label}
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
                    {st.sub}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
