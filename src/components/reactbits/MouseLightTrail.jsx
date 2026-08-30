import React, { useEffect, useRef } from 'react';

/**
 * Pure White & Platinum Silver Light Trail with Deep Navy Ambient Glow
 */
export default function MouseLightTrail() {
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

    const particles = [];
    const colors = [
      '#FFFFFF', // Crisp White
      '#F8FAFC', // Chalk White
      '#E2E8F0', // Platinum Grey
      '#CBD5E1', // Silver
      '#94A3B8', // Slate Grey
      '#FFFFFF', // Crisp White
    ];

    let mouseX = -100;
    let mouseY = -100;
    let prevMouseX = -100;
    let prevMouseY = -100;
    let colorIndex = 0;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const speed = Math.hypot(mouseX - prevMouseX, mouseY - prevMouseY);
      const count = Math.min(Math.floor(speed / 4) + 2, 6);

      for (let i = 0; i < count; i++) {
        colorIndex = (colorIndex + 1) % colors.length;
        particles.push({
          x: mouseX + (Math.random() - 0.5) * 10,
          y: mouseY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 1.8,
          vy: (Math.random() - 0.5) * 1.8,
          size: Math.random() * 3.8 + 2,
          alpha: 0.9,
          color: colors[colorIndex],
          decay: Math.random() * 0.028 + 0.016,
        });
      }

      prevMouseX = mouseX;
      prevMouseY = mouseY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep navy & silver aura under cursor
      if (mouseX > 0 && mouseY > 0) {
        const aura = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 65);
        aura.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
        aura.addColorStop(0.5, 'rgba(30, 58, 138, 0.15)');
        aura.addColorStop(1, 'rgba(7, 14, 36, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, 65, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        p.size *= 0.97;

        if (p.alpha <= 0 || p.size <= 0.5) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowColor = '#FFFFFF';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-40 w-full h-full"
    />
  );
}
