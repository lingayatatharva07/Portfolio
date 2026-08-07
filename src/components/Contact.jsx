import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send, Copy, Check, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo } from '../data/portfolioData';
import { playSound } from '../utils/audio';

export default function Contact({ soundEnabled }) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = (key, text) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    playSound('pop', soundEnabled);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitted(true);
    playSound('success', soundEnabled);

    // Fire Confetti animation
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#14b8a6', '#00f0ff', '#ffffff']
      });
    } catch (err) {}

    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="glass-card" style={{ padding: '56px 40px', position: 'relative', overflow: 'hidden' }}>
          
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px' }}>
            <div className="eyebrow">// GET IN TOUCH</div>
            <h2 style={{ fontSize: '2.25rem', marginBottom: '12px' }}>Let's Build Something Together.</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
              Open to full-stack engineering roles, AI/ML research collaborations, and internships.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '40px', alignItems: 'start' }}>
            
            {/* Direct Channels */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '8px', color: 'var(--amber)', fontFamily: 'var(--font-mono)' }}>
                // DIRECT CHANNELS
              </h3>

              {[
                { key: 'email', label: 'Email', value: personalInfo.email, icon: Mail, href: `mailto:${personalInfo.email}` },
                { key: 'linkedin', label: 'LinkedIn', value: 'atharva-lingayat07', icon: Linkedin, href: personalInfo.linkedin },
                { key: 'github', label: 'GitHub', value: 'lingayatatharva07', icon: Github, href: personalInfo.github },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.key}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: 'var(--bg-dark)',
                      border: '1px solid var(--border)',
                      padding: '14px 16px',
                      borderRadius: '10px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <Icon size={18} color="var(--amber)" />
                      <div>
                        <div style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                          {item.label}
                        </div>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          style={{ color: 'var(--text-main)', fontSize: '13px', textDecoration: 'none', fontWeight: 500 }}
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>

                    <button
                      className="btn-icon"
                      onClick={() => handleCopy(item.key, item.value)}
                      style={{ width: '32px', height: '32px' }}
                      title="Copy to clipboard"
                    >
                      {copiedKey === item.key ? <Check size={14} color="#22c55e" /> : <Copy size={14} />}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Interactive Form */}
            <div>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      style={{
                        width: '100%',
                        backgroundColor: 'var(--bg-dark)',
                        border: '1px solid var(--border)',
                        borderRadius: '8px',
                        padding: '10px 14px',
                        color: 'var(--text-main)',
                        fontSize: '13px',
                        outline: 'none',
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                      YOUR EMAIL *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@company.com"
                      style={{
                        width: '100%',
                        backgroundColor: 'var(--bg-dark)',
                        border: '1px solid var(--border)',
                        borderRadius: '8px',
                        padding: '10px 14px',
                        color: 'var(--text-main)',
                        fontSize: '13px',
                        outline: 'none',
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                    SUBJECT
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Project Inquiry / Job Opportunity"
                    style={{
                      width: '100%',
                      backgroundColor: 'var(--bg-dark)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      padding: '10px 14px',
                      color: 'var(--text-main)',
                      fontSize: '13px',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                    MESSAGE *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hi Atharva, we would love to discuss a full-stack / AI project with you..."
                    style={{
                      width: '100%',
                      backgroundColor: 'var(--bg-dark)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      padding: '10px 14px',
                      color: 'var(--text-main)',
                      fontSize: '13px',
                      outline: 'none',
                      resize: 'vertical',
                    }}
                  />
                </div>

                <button className="btn btn-primary" type="submit" style={{ padding: '12px 24px', width: '100%' }}>
                  <Send size={16} /> Send Message
                </button>

                {submitted && (
                  <div
                    style={{
                      backgroundColor: 'rgba(34, 197, 94, 0.15)',
                      border: '1px solid #22c55e',
                      color: '#22c55e',
                      borderRadius: '8px',
                      padding: '12px',
                      textAlign: 'center',
                      fontSize: '13px',
                      fontFamily: 'var(--font-mono)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                    }}
                  >
                    <Sparkles size={16} /> Message sent successfully! Atharva will get back to you shortly.
                  </div>
                )}
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
