import React, { useState, useEffect } from 'react';
import CanvasBackground from './components/CanvasBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import IntroLoader from './components/IntroLoader';

export default function App() {
  const [theme, setTheme] = useState('default');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: 'var(--bg-dark)' }}>
      {/* Intro Loader Animation Screen */}
      {showIntro && <IntroLoader onComplete={() => setShowIntro(false)} />}

      {/* Interactive Particle Network Canvas */}
      <CanvasBackground theme={theme} />

      {/* Main Portfolio Content */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        <Navbar
          theme={theme}
          setTheme={setTheme}
          soundEnabled={soundEnabled}
          setSoundEnabled={setSoundEnabled}
        />

        <Hero soundEnabled={soundEnabled} />

        <About />

        <Projects soundEnabled={soundEnabled} />

        <Skills soundEnabled={soundEnabled} />

        <Education />

        <Contact soundEnabled={soundEnabled} />

        <Footer />
      </div>
    </div>
  );
}
