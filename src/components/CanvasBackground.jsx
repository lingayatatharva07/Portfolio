import React, { useEffect, useRef } from 'react';

export default function CanvasBackground({ theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Mouse tracker & Shockwave Ripples
    const mouse = { x: width / 2, y: height / 2, radius: 180 };
    const shockwaves = [];

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleClick = (e) => {
      shockwaves.push({
        x: e.clientX,
        y: e.clientY,
        radius: 10,
        maxRadius: 180,
        alpha: 1.0,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    // Code & Data Floating Symbols
    const codeSymbols = ['{ }', 'SELECT', 'Java', 'SQL', 'Python', 'import', 'DataFrame', 'API', 'ETL'];
    const floatingNodes = Array.from({ length: 14 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      symbol: codeSymbols[Math.floor(Math.random() * codeSymbols.length)],
      vy: (Math.random() * 0.4 + 0.2) * -1,
      opacity: Math.random() * 0.25 + 0.1,
      size: Math.floor(Math.random() * 4) + 11,
    }));

    // Create main particle network
    const count = Math.min(Math.floor(width / 15), 85);
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.5) * 0.9,
      radius: Math.random() * 2 + 1,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Accent colors based on theme
      let particleColor = 'rgba(245, 158, 11, ';
      let lineColor = 'rgba(245, 158, 11, ';
      if (theme === 'cyber') {
        particleColor = 'rgba(0, 240, 255, ';
        lineColor = 'rgba(0, 240, 255, ';
      } else if (theme === 'emerald') {
        particleColor = 'rgba(16, 185, 129, ';
        lineColor = 'rgba(16, 185, 129, ';
      } else if (theme === 'midnight') {
        particleColor = 'rgba(99, 102, 241, ';
        lineColor = 'rgba(99, 102, 241, ';
      }

      // Render Floating Tech Code Symbols
      ctx.font = '12px JetBrains Mono, monospace';
      floatingNodes.forEach((node) => {
        node.y += node.vy;
        if (node.y < -20) {
          node.y = height + 20;
          node.x = Math.random() * width;
        }
        ctx.fillStyle = particleColor + node.opacity + ')';
        ctx.fillText(node.symbol, node.x, node.y);
      });

      // Render & Expand Click Shockwaves
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += 6;
        sw.alpha -= 0.025;

        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = lineColor + Math.max(sw.alpha, 0) + ')';
        ctx.lineWidth = 2;
        ctx.stroke();

        if (sw.alpha <= 0 || sw.radius >= sw.maxRadius) {
          shockwaves.splice(i, 1);
        }
      }

      // Update & Render Particles
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Distance to mouse (Magnet Effect)
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          p.x -= (dx / dist) * force * 1.5;
          p.y -= (dy / dist) * force * 1.5;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = particleColor + (dist < mouse.radius ? '0.85)' : '0.35)');
        ctx.fill();

        // Connect nearby particles with laser lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const pdx = p.x - p2.x;
          const pdy = p.y - p2.y;
          const pdist = Math.sqrt(pdx * pdx + pdy * pdy);

          if (pdist < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            const alpha = (1 - pdist / 135) * 0.22;
            ctx.strokeStyle = lineColor + alpha + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
