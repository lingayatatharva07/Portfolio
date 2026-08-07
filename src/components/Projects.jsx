import React, { useState, useEffect } from 'react';
import { ExternalLink, Github, Star, Search, Sparkles, X, Info } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { playSound } from '../utils/audio';

export default function Projects({ soundEnabled }) {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [likes, setLikes] = useState({});

  useEffect(() => {
    const savedLikes = localStorage.getItem('user_project_likes');
    if (savedLikes) {
      setLikes(JSON.parse(savedLikes));
    }
  }, []);

  const handleLike = (id, e) => {
    e.stopPropagation();
    const current = likes[id] || 0;
    const updated = { ...likes, [id]: current + 1 };
    setLikes(updated);
    localStorage.setItem('user_project_likes', JSON.stringify(updated));
    playSound('pop', soundEnabled);
  };

  const filteredProjects = projectsData.filter((p) => {
    const matchesCategory = filter === 'All' || p.category === filter;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <div className="eyebrow">// SELECTED WORK</div>
            <h2 className="section-title">Projects & Systems</h2>
          </div>

          {/* Filter Chips & Search Bar */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            {/* Search Input */}
            <div style={{ position: 'relative' }}>
              <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                  padding: '7px 12px 7px 32px',
                  color: 'var(--text-main)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  outline: 'none',
                }}
              />
            </div>

            {/* Filter Pills */}
            <div style={{ display: 'flex', gap: '6px' }}>
              {['All', 'Full-Stack', 'AI/ML'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setFilter(cat);
                    playSound('click', soundEnabled);
                  }}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '6px',
                    border: '1px solid',
                    borderColor: filter === cat ? 'var(--amber)' : 'var(--border)',
                    backgroundColor: filter === cat ? 'rgba(245, 158, 11, 0.12)' : 'var(--bg-card)',
                    color: filter === cat ? 'var(--amber)' : 'var(--text-muted)',
                    fontSize: '12px',
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Project Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {filteredProjects.map((p, idx) => {
            const count = p.stars + (likes[p.id] || 0);
            return (
              <div
                key={p.id}
                className="glass-card"
                onClick={() => {
                  setSelectedProject(p);
                  playSound('pop', soundEnabled);
                }}
                style={{
                  padding: '28px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  cursor: 'pointer',
                  position: 'relative',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--teal)', fontSize: '13px', fontWeight: 600 }}>
                    0{idx + 1}
                  </span>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <button
                      onClick={(e) => handleLike(p.id, e)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '11px',
                        fontFamily: 'var(--font-mono)',
                        padding: '3px 8px',
                        borderRadius: '20px',
                        border: '1px solid var(--border)',
                        backgroundColor: 'rgba(255,255,255,0.04)',
                        color: 'var(--amber)',
                        cursor: 'pointer',
                      }}
                      title="Star project"
                    >
                      <Star size={12} fill="var(--amber)" /> {count}
                    </button>
                    <span className="badge">{p.category}</span>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.3rem', color: 'var(--text-main)' }}>{p.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '13.5px', flexGrow: 1, lineHeight: 1.6 }}>
                  {p.tagline}
                </p>

                {/* Metrics Pill */}
                <div style={{ fontSize: '11.5px', fontFamily: 'var(--font-mono)', color: 'var(--teal)' }}>
                  📊 {p.metrics}
                </div>

                {/* Tech Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        backgroundColor: '#1b2232',
                        color: 'var(--text-muted)',
                        padding: '3px 8px',
                        borderRadius: '4px',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div style={{ display: 'flex', gap: '14px', paddingTop: '8px', borderTop: '1px solid var(--border)' }}>
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px',
                        color: 'var(--amber)',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      Live Demo <ExternalLink size={13} />
                    </a>
                  )}
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '12px',
                      color: 'var(--text-muted)',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    GitHub <Github size={13} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              backdropFilter: 'blur(8px)',
              zIndex: 1000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
            onClick={() => setSelectedProject(null)}
          >
            <div
              style={{
                width: '100%',
                maxWidth: '560px',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--amber)',
                borderRadius: '16px',
                padding: '32px',
                boxShadow: '0 24px 60px var(--amber-glow)',
                position: 'relative',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="btn-icon"
                onClick={() => setSelectedProject(null)}
                style={{ position: 'absolute', top: '20px', right: '20px', width: '32px', height: '32px' }}
              >
                <X size={16} />
              </button>

              <span className="badge" style={{ marginBottom: '12px' }}>{selectedProject.category}</span>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '8px' }}>{selectedProject.title}</h2>
              <p style={{ color: 'var(--amber)', fontFamily: 'var(--font-mono)', fontSize: '13px', marginBottom: '16px' }}>
                {selectedProject.tagline}
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.7, marginBottom: '20px' }}>
                {selectedProject.description}
              </p>

              <div style={{ backgroundColor: 'var(--bg-dark)', padding: '14px', borderRadius: '8px', marginBottom: '24px' }}>
                <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--teal)', marginBottom: '4px' }}>
                  SYSTEM METRICS
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-main)', fontFamily: 'var(--font-mono)' }}>
                  {selectedProject.metrics}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                {selectedProject.liveUrl && (
                  <a className="btn btn-primary" href={selectedProject.liveUrl} target="_blank" rel="noreferrer">
                    Launch Live App <ExternalLink size={14} />
                  </a>
                )}
                <a className="btn btn-secondary" href={selectedProject.githubUrl} target="_blank" rel="noreferrer">
                  Source Code <Github size={14} />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
