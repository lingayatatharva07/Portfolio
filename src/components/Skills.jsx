import React, { useState } from 'react';
import { Terminal, Grid, BarChart2, Code2, Database, Cpu } from 'lucide-react';
import { skillsCategoryData } from '../data/portfolioData';
import { playSound } from '../utils/audio';

export default function Skills({ soundEnabled }) {
  const [roleFilter, setRoleFilter] = useState('All'); // 'All' | 'Java' | 'Data'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'bars'

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="eyebrow">// CORE SKILLS & TOOLBOX</div>
            <h2 className="section-title">Java Engineering & Data Analytics</h2>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
            {/* Role Filter Pills */}
            <div style={{ display: 'flex', gap: '6px' }}>
              {[
                { id: 'All', label: 'All Roles' },
                { id: 'Java', label: '☕ Java Developer' },
                { id: 'Data', label: '📊 Data Analyst' },
              ].map((rf) => (
                <button
                  key={rf.id}
                  onClick={() => { setRoleFilter(rf.id); playSound('click', soundEnabled); }}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: '1px solid',
                    borderColor: roleFilter === rf.id ? 'var(--amber)' : 'var(--border)',
                    backgroundColor: roleFilter === rf.id ? 'rgba(245, 158, 11, 0.12)' : 'var(--bg-card)',
                    color: roleFilter === rf.id ? 'var(--amber)' : 'var(--text-muted)',
                    fontSize: '12px',
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer',
                  }}
                >
                  {rf.label}
                </button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div style={{ display: 'flex', gap: '4px', backgroundColor: 'var(--bg-card)', padding: '3px', borderRadius: '8px', border: '1px solid var(--border)' }}>
              <button
                onClick={() => { setViewMode('grid'); playSound('click', soundEnabled); }}
                style={{
                  padding: '5px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: viewMode === 'grid' ? 'var(--amber)' : 'transparent',
                  color: viewMode === 'grid' ? '#0b0f17' : 'var(--text-muted)',
                  fontSize: '11px',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Chips
              </button>
              <button
                onClick={() => { setViewMode('bars'); playSound('click', soundEnabled); }}
                style={{
                  padding: '5px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: viewMode === 'bars' ? 'var(--amber)' : 'transparent',
                  color: viewMode === 'bars' ? '#0b0f17' : 'var(--text-muted)',
                  fontSize: '11px',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Proficiency
              </button>
            </div>
          </div>
        </div>

        {/* Skills Categories */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '28px' }}>
          {Object.entries(skillsCategoryData)
            .filter(([category]) => {
              if (roleFilter === 'Java') return category.includes('Java') || category.includes('CS') || category.includes('Tools');
              if (roleFilter === 'Data') return category.includes('Data') || category.includes('CS') || category.includes('Tools');
              return true;
            })
            .map(([category, items]) => (
              <div key={category} className="glass-card" style={{ padding: '24px' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '13px',
                    color: category.includes('Java') ? 'var(--amber)' : category.includes('Data') ? 'var(--teal)' : 'var(--text-main)',
                    marginBottom: '18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <Terminal size={14} color="var(--amber)" /> // {category}
                </h3>

                {viewMode === 'grid' ? (
                  /* Chip View */
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {items.map((skill) => (
                      <div
                        key={skill.name}
                        style={{
                          fontSize: '12.5px',
                          padding: '7px 12px',
                          borderRadius: '8px',
                          border: '1px solid var(--border)',
                          backgroundColor: 'var(--bg-dark)',
                          color: 'var(--text-main)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                        }}
                      >
                        <span>{skill.icon}</span>
                        <span>{skill.name}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Progress Bars View */
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {items.map((skill) => (
                      <div key={skill.name}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>
                          <span>{skill.icon} {skill.name}</span>
                          <span style={{ color: 'var(--amber)' }}>{skill.level}%</span>
                        </div>
                        <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--bg-dark)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div
                            style={{
                              width: `${skill.level}%`,
                              height: '100%',
                              background: 'linear-gradient(90deg, var(--amber) 0%, var(--teal) 100%)',
                              borderRadius: '3px',
                              transition: 'width 0.8s ease',
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
