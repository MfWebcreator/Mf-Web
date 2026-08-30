import React, { useEffect, useRef } from 'react';

/**
 * 3D Glass Refraction Orb & Kinetic Mesh inspired by Casa Di Solare / WebGL award-winning sites.
 * Rendered in luxury monochrome grey and obsidian black.
 */
export default function SolareOrbCanvas() {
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

    const mouse = {
      x: width * 0.5,
      y: height * 0.45,
      targetX: width * 0.5,
      targetY: height * 0.45,
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    let time = 0;

    const render = () => {
      time += 0.015;

      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const centerX = width > 1024 ? width * 0.65 : width * 0.5;
      const centerY = height * 0.48;
      const baseRadius = Math.min(width * 0.22, 220);

      // 1. Ambient Background Glow Behind the Orb
      const bgGlow = ctx.createRadialGradient(
        centerX,
        centerY,
        baseRadius * 0.2,
        centerX,
        centerY,
        baseRadius * 2.5
      );
      bgGlow.addColorStop(0, 'rgba(255, 255, 255, 0.06)');
      bgGlow.addColorStop(0.5, 'rgba(120, 120, 130, 0.02)');
      bgGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = bgGlow;
      ctx.beginPath();
      ctx.arc(centerX, centerY, baseRadius * 2.5, 0, Math.PI * 2);
      ctx.fill();

      // 2. Kinetic Latitude & Longitude Rings (3D Wireframe / Glass Sphere)
      const numRings = 16;
      ctx.save();
      ctx.translate(centerX, centerY);

      const rotY = (mouse.x - width / 2) * 0.0015 + time * 0.3;
      const rotX = (mouse.y - height / 2) * 0.0015 + Math.sin(time * 0.5) * 0.2;

      for (let i = 0; i < numRings; i++) {
        const phi = (i / numRings) * Math.PI;
        const r = baseRadius * Math.sin(phi);
        const y = baseRadius * Math.cos(phi);

        ctx.save();
        ctx.beginPath();
        
        const scaleX = Math.cos(rotY + i * 0.1);
        const scaleY = Math.sin(rotX + i * 0.1) * 0.5 + 0.5;

        ctx.ellipse(0, y * scaleY, Math.abs(r * scaleX), Math.abs(r * 0.35), rotY * 0.2, 0, Math.PI * 2);
        
        const opacity = Math.sin(phi) * 0.18 + 0.04;
        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      // Vertical Meridians
      for (let j = 0; j < 8; j++) {
        const theta = (j / 8) * Math.PI + rotY;
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(0, 0, Math.abs(baseRadius * Math.sin(theta)), baseRadius, rotX * 0.3, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, 0.08)`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      // 3. Central Glass Refraction Sphere
      const glassGrad = ctx.createRadialGradient(
        -baseRadius * 0.3,
        -baseRadius * 0.3,
        baseRadius * 0.1,
        0,
        0,
        baseRadius
      );
      glassGrad.addColorStop(0, 'rgba(255, 255, 255, 0.18)');
      glassGrad.addColorStop(0.4, 'rgba(255, 255, 255, 0.04)');
      glassGrad.addColorStop(0.8, 'rgba(0, 0, 0, 0.4)');
      glassGrad.addColorStop(1, 'rgba(255, 255, 255, 0.22)');

      ctx.beginPath();
      ctx.arc(0, 0, baseRadius, 0, Math.PI * 2);
      ctx.fillStyle = glassGrad;
      ctx.fill();

      // Outer rim highlight
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Specular highlight gleam
      ctx.beginPath();
      ctx.ellipse(-baseRadius * 0.35, -baseRadius * 0.35, baseRadius * 0.22, baseRadius * 0.12, -Math.PI / 4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.filter = 'blur(4px)';
      ctx.fill();
      ctx.filter = 'none';

      ctx.restore();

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
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-black">
      {/* Film Grain Texture */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none mix-blend-screen"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
