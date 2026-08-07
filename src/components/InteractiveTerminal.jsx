import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, CornerDownLeft, Sparkles, Trash2 } from 'lucide-react';
import { personalInfo, projectsData, skillsCategoryData } from '../data/portfolioData';
import { playSound } from '../utils/audio';

export default function InteractiveTerminal({ isOpen, onClose, soundEnabled }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'output', text: '⚡ Atharva Dev Shell v2.4.0 [Type "help" for available commands]' }
  ]);
  const [cmdIndex, setCmdIndex] = useState(-1);
  const [commandHistoryList, setCommandHistoryList] = useState([]);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (cmdStr) => {
    const trimmed = cmdStr.trim().toLowerCase();
    if (!trimmed) return;

    playSound('terminal', soundEnabled);

    const newHistory = [...history, { type: 'input', text: `$ ${cmdStr}` }];
    setCommandHistoryList((prev) => [...prev, cmdStr]);
    setCmdIndex(-1);

    if (trimmed === 'help') {
      newHistory.push({
        type: 'output',
        text: `Available Commands:
  about     - View bio and educational summary
  skills    - List core full-stack & AI technical skills
  projects  - View featured projects & live links
  contact   - Display email, phone, and social links
  matrix    - Toggle Cyber Matrix theme
  sudo hire - Send hiring invitation signal
  clear     - Clear terminal buffer`
      });
    } else if (trimmed === 'about') {
      newHistory.push({
        type: 'output',
        text: `${personalInfo.name} — ${personalInfo.title}\n${personalInfo.about}\nStatus: ${personalInfo.status}`
      });
    } else if (trimmed === 'skills') {
      let outputText = 'Technical Skill Breakdown:\n';
      Object.entries(skillsCategoryData).forEach(([cat, list]) => {
        outputText += `\n[ ${cat} ]\n`;
        list.forEach((s) => {
          outputText += ` • ${s.name} (${s.level}% proficiency)\n`;
        });
      });
      newHistory.push({ type: 'output', text: outputText });
    } else if (trimmed === 'projects') {
      let outputText = 'Selected Featured Work:\n\n';
      projectsData.forEach((p, idx) => {
        outputText += `${idx + 1}. ${p.title} (${p.category})\n   ${p.tagline}\n   Tags: ${p.tags.join(', ')}\n   Link: ${p.liveUrl}\n\n`;
      });
      newHistory.push({ type: 'output', text: outputText });
    } else if (trimmed === 'contact') {
      newHistory.push({
        type: 'output',
        text: `Get in Touch:\n Email:    ${personalInfo.email}\n Phone:    ${personalInfo.phone}\n LinkedIn: ${personalInfo.linkedin}\n GitHub:   ${personalInfo.github}`
      });
    } else if (trimmed === 'sudo hire') {
      newHistory.push({
        type: 'output',
        text: `🎉 EXCELLENT DECISION!
Initiating contract sequence for Atharva Lingayat...
[✓] Background Check: Passed
[✓] MCA AI/ML Specialization: Validated
[✓] Full Stack Java & React Expertise: Verified
Please send an email to ${personalInfo.email} to finalize onboarding!`
      });
      playSound('success', soundEnabled);
    } else if (trimmed === 'clear') {
      setHistory([{ type: 'output', text: 'Terminal buffer cleared.' }]);
      setInput('');
      return;
    } else {
      newHistory.push({
        type: 'output',
        text: `Command not found: "${cmdStr}". Type "help" for a list of valid commands.`
      });
    }

    setHistory(newHistory);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistoryList.length > 0) {
        const nextIdx = cmdIndex === -1 ? commandHistoryList.length - 1 : Math.max(0, cmdIndex - 1);
        setCmdIndex(nextIdx);
        setInput(commandHistoryList[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdIndex !== -1) {
        const nextIdx = cmdIndex + 1;
        if (nextIdx >= commandHistoryList.length) {
          setCmdIndex(-1);
          setInput('');
        } else {
          setCmdIndex(nextIdx);
          setInput(commandHistoryList[nextIdx]);
        }
      }
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(8px)',
        zIndex: 1100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '720px',
          height: '500px',
          backgroundColor: '#090d16',
          border: '1px solid var(--amber)',
          borderRadius: '14px',
          boxShadow: '0 24px 60px var(--amber-glow)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: '12px 18px',
            backgroundColor: '#111726',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TerminalIcon size={16} color="var(--amber)" />
            <span style={{ fontSize: '13px', fontFamily: 'var(--font-mono)', color: 'var(--text-main)', fontWeight: 600 }}>
              atharva@dev-workstation:~
            </span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => setHistory([{ type: 'output', text: 'Terminal cleared.' }])}
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              title="Clear terminal"
            >
              <Trash2 size={15} />
            </button>
            <button
              onClick={onClose}
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Quick Command Chips */}
        <div
          style={{
            padding: '8px 16px',
            backgroundColor: '#0c1220',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
          }}
        >
          {['help', 'about', 'skills', 'projects', 'contact', 'sudo hire', 'clear'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => handleCommand(cmd)}
              style={{
                fontSize: '11px',
                fontFamily: 'var(--font-mono)',
                padding: '3px 8px',
                borderRadius: '4px',
                border: '1px solid var(--border)',
                backgroundColor: 'rgba(255,255,255,0.04)',
                color: 'var(--amber)',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Output Console */}
        <div
          style={{
            flex: 1,
            padding: '16px 20px',
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            lineHeight: '1.6',
            color: '#34d399',
            overflowY: 'auto',
          }}
        >
          {history.map((item, idx) => (
            <div
              key={idx}
              style={{
                marginBottom: '10px',
                color: item.type === 'input' ? 'var(--amber)' : '#34d399',
                whiteSpace: 'pre-wrap',
              }}
            >
              {item.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Prompt Input */}
        <div
          style={{
            padding: '12px 18px',
            backgroundColor: '#111726',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <span style={{ color: 'var(--amber)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (e.g. 'help', 'skills', 'projects')..."
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              outline: 'none',
              color: 'var(--text-main)',
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
            }}
          />
          <button
            onClick={() => handleCommand(input)}
            className="btn btn-primary"
            style={{ padding: '4px 10px', fontSize: '11px' }}
          >
            <CornerDownLeft size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
