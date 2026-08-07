import React, { useState } from 'react';
import { Play, Copy, Check, Terminal, FileCode, Code, RefreshCw } from 'lucide-react';
import { codeSnippets } from '../data/portfolioData';
import { playSound } from '../utils/audio';

export default function InteractiveIDE({ soundEnabled }) {
  const [activeTab, setActiveTab] = useState('Developer.java');
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [executionOutput, setExecutionOutput] = useState(null);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setExecutionOutput(null);
    playSound('click', soundEnabled);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab]);
    setCopied(true);
    playSound('pop', soundEnabled);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunCode = () => {
    setIsRunning(true);
    setExecutionOutput(null);
    playSound('terminal', soundEnabled);

    setTimeout(() => {
      setIsRunning(false);
      if (activeTab === 'Developer.java') {
        setExecutionOutput([
          'Compiling Developer.java...',
          '✓ Build Successful (0 errors, 0 warnings)',
          'Executing: java Developer',
          '----------------------------------------',
          'Atharva Lingayat — Java Full Stack Dev',
          'Stack: [Java, Spring Boot, React, SQL]',
          'Status: Shipping production features...',
          '----------------------------------------',
          'Process finished with exit code 0'
        ]);
      } else if (activeTab === 'AI_Pipeline.py') {
        setExecutionOutput([
          'Initialising PyTorch CUDA runtime...',
          'Loading YOLOv8 weights: yolov8n.pt',
          '🚀 AI Engine Initialized on CUDA:0 (NVIDIA RTX)',
          'Processing stream frame [1024x768] @ 60fps',
          'Thermal-to-RGB GAN Translation: Active',
          'Road extraction accuracy: 92.1% mAP',
          'Process finished with exit code 0'
        ]);
      } else if (activeTab === 'Profile.json') {
        setExecutionOutput([
          'Parsing Profile.json syntax...',
          '✓ Valid JSON 1.0 Document',
          'Parsed Developer: Atharva Lingayat',
          'Location: Nagpur, India',
          'Degree: MCA AI/ML @ RCOEM'
        ]);
      } else {
        setExecutionOutput([
          'Executing System.sh...',
          '=== ATHARVA DEV SYSTEM INITIALIZED ===',
          'Operating System: Linux x86_64 / Web Container',
          'Status: 🟢 ALL SERVICES ONLINE',
          'Ready for incoming deployment requests.'
        ]);
      }
      playSound('success', soundEnabled);
    }, 600);
  };

  return (
    <div
      className="glass-card"
      style={{
        overflow: 'hidden',
        boxShadow: '0 20px 60px -15px rgba(0, 0, 0, 0.7)',
        border: '1px solid var(--border)',
      }}
    >
      {/* IDE Header Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 16px',
          backgroundColor: 'rgba(10, 14, 22, 0.9)',
          borderBottom: '1px solid var(--border)',
          flexWrap: 'wrap',
          gap: '8px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#ff5f56' }} />
          <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#ffbd2e' }} />
          <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#27c93f' }} />
          <span
            style={{
              marginLeft: '12px',
              fontSize: '12px',
              fontFamily: 'var(--font-mono)',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Code size={14} color="var(--amber)" /> Atharva-IDE
          </span>
        </div>

        {/* File Tabs */}
        <div style={{ display: 'flex', gap: '4px', overflowX: 'auto' }}>
          {Object.keys(codeSnippets).map((file) => (
            <button
              key={file}
              onClick={() => handleTabChange(file)}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11.5px',
                padding: '4px 10px',
                borderRadius: '4px',
                border: 'none',
                backgroundColor: activeTab === file ? 'var(--bg-card)' : 'transparent',
                color: activeTab === file ? 'var(--amber)' : 'var(--text-muted)',
                cursor: 'pointer',
                borderBottom: activeTab === file ? '2px solid var(--amber)' : '2px solid transparent',
              }}
            >
              {file}
            </button>
          ))}
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            className="btn btn-secondary"
            onClick={handleCopy}
            style={{ padding: '4px 8px', fontSize: '11px' }}
            title="Copy code"
          >
            {copied ? <Check size={12} color="#22c55e" /> : <Copy size={12} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button
            className="btn btn-primary"
            onClick={handleRunCode}
            disabled={isRunning}
            style={{ padding: '4px 10px', fontSize: '11px' }}
          >
            {isRunning ? <RefreshCw size={12} className="animate-spin" /> : <Play size={12} />}
            Run
          </button>
        </div>
      </div>

      {/* Code Body */}
      <div
        style={{
          padding: '18px 20px',
          fontFamily: 'var(--font-mono)',
          fontSize: '13px',
          lineHeight: '1.7',
          backgroundColor: '#0c1019',
          color: '#e2e8f0',
          maxHeight: '260px',
          overflowY: 'auto',
          position: 'relative',
        }}
      >
        <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
          {codeSnippets[activeTab]}
        </pre>
      </div>

      {/* Execution Terminal Output Bar */}
      {executionOutput && (
        <div
          style={{
            borderTop: '1px solid var(--border)',
            backgroundColor: '#070a10',
            padding: '14px 18px',
            fontFamily: 'var(--font-mono)',
            fontSize: '11.5px',
            color: '#34d399',
            maxHeight: '160px',
            overflowY: 'auto',
          }}
        >
          <div style={{ color: 'var(--amber)', marginBottom: '6px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Terminal size={13} /> TERMINAL OUTPUT
          </div>
          {executionOutput.map((line, idx) => (
            <div key={idx} style={{ opacity: 0.9 }}>
              {line}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
