import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';

function IntroSphereCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 300);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 300);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = (e.clientX - rect.left - width / 2) * 0.003;
      mouseY = (e.clientY - rect.top - height / 2) * 0.003;
    };
    window.addEventListener('mousemove', handleMouseMove);

    let time = 0;

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) * 0.38;

      ctx.save();
      ctx.translate(centerX, centerY);

      // Ambient background glow
      const bgGlow = ctx.createRadialGradient(0, 0, radius * 0.2, 0, 0, radius * 1.8);
      bgGlow.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
      bgGlow.addColorStop(0.5, 'rgba(255, 255, 255, 0.03)');
      bgGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = bgGlow;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Kinetic 3D Wireframe Rings
      const numRings = 16;
      const rotY = mouseX + time * 0.4;
      const rotX = mouseY + Math.sin(time * 0.5) * 0.2;

      for (let i = 0; i < numRings; i++) {
        const phi = (i / numRings) * Math.PI;
        const r = radius * Math.sin(phi);
        const y = radius * Math.cos(phi);

        ctx.save();
        ctx.beginPath();

        const scaleX = Math.cos(rotY + i * 0.12);
        const scaleY = Math.sin(rotX + i * 0.12) * 0.5 + 0.5;

        ctx.ellipse(0, y * scaleY, Math.abs(r * scaleX), Math.abs(r * 0.35), rotY * 0.2, 0, Math.PI * 2);

        const opacity = Math.sin(phi) * 0.25 + 0.05;
        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
      }

      // Vertical Meridians
      for (let j = 0; j < 8; j++) {
        const theta = (j / 8) * Math.PI + rotY;
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(0, 0, Math.abs(radius * Math.sin(theta)), radius, rotX * 0.3, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, 0.12)`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      // Central Glass Refraction Orb Surface
      const glassGrad = ctx.createRadialGradient(
        -radius * 0.3,
        -radius * 0.3,
        radius * 0.1,
        0,
        0,
        radius
      );
      glassGrad.addColorStop(0, 'rgba(255, 255, 255, 0.25)');
      glassGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.05)');
      glassGrad.addColorStop(0.9, 'rgba(0, 0, 0, 0.5)');
      glassGrad.addColorStop(1, 'rgba(255, 255, 255, 0.3)');

      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fillStyle = glassGrad;
      ctx.fill();

      // Outer Rim Highlight
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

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

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}

export default function IntroCurtain({ onEnter }) {
  const [displayText, setDisplayText] = useState('');
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const fullText = "Welcome to my portfolio website";

  // Typing effect
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 40);

    return () => clearInterval(interval);
  }, []);

  // Progress counter
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 2;
      });
    }, 20);

    return () => clearInterval(timer);
  }, []);

  const handleExit = useCallback(() => {
    if (isExiting) return;
    setIsExiting(true);
    setTimeout(() => {
      if (onEnter) onEnter();
    }, 850);
  }, [isExiting, onEnter]);

  // Scroll and touch detection
  useEffect(() => {
    const handleWheel = (e) => {
      if (e.deltaY > 15 || e.deltaY < -15) {
        handleExit();
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      const touchEndY = e.touches[0].clientY;
      if (Math.abs(touchStartY - touchEndY) > 25) {
        handleExit();
      }
    };

    const handleKeyDown = (e) => {
      if (['ArrowDown', 'ArrowUp', 'Space', 'Enter', 'PageDown'].includes(e.code)) {
        handleExit();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleExit]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="intro-curtain"
          initial={{ y: 0 }}
          exit={{ 
            y: '-100%',
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] }
          }}
          onClick={handleExit}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black px-6 sm:px-12 py-10 text-white select-none overflow-hidden cursor-pointer"
        >
          {/* Ambient Lighting & Film Grain Texture */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0,rgba(0,0,0,1)_70%)] pointer-events-none" />
          <div 
            className="absolute inset-0 opacity-[0.04] pointer-events-none mix-blend-screen"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
            }}
          />

          {/* Top Editorial Bar */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full flex items-center justify-between z-10 border-b border-white/10 pb-4 pointer-events-none"
          >
            <div className="flex items-center gap-3">
              <span className="font-display font-extrabold text-sm tracking-tight text-white">
                MF-WEB
              </span>
              <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest border border-white/15 px-2 py-0.5 rounded-full">
                DIGITAL STUDIO
              </span>
            </div>

            <span className="font-mono text-[11px] text-zinc-500 tracking-[0.2em] uppercase">
              INICIALIZANDO
            </span>
          </motion.div>

          {/* Center 3D Orb & Typographic Title */}
          <div className="text-center max-w-3xl px-4 my-auto z-10 pointer-events-none flex flex-col items-center">
            
            {/* 3D Kinetic Glass Sphere Canvas */}
            <div className="w-48 h-48 sm:w-64 sm:h-64 mb-6 relative">
              <IntroSphereCanvas />
            </div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.03] backdrop-blur-xl text-[11px] font-mono text-zinc-300 mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>EXPERIÊNCIA INTERATIVA</span>
            </motion.div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.03em] font-display uppercase min-h-[4rem] sm:min-h-[5.5rem] flex items-center justify-center text-white">
              <span>{displayText}</span>
              <span className="inline-block w-1.5 h-8 sm:h-12 bg-white ml-2 animate-pulse" />
            </h1>

            {/* Subtle Progress Bar */}
            <div className="mt-8 max-w-xs mx-auto w-full">
              <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 mb-2">
                <span>PROGRESSO</span>
                <span className="text-white font-bold">{progress}%</span>
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Bottom Interactive Scroll Trigger */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="group flex flex-col items-center gap-3 pt-4 z-10"
          >
            <div className="relative inline-flex items-center h-12 rounded-full cursor-pointer select-none transition-transform duration-300 group-hover:scale-105">
              <div className="flex items-center h-full pl-6 pr-14 text-xs font-mono tracking-widest uppercase font-semibold bg-white text-black rounded-full shadow-2xl">
                Toque em qualquer lugar ou role para entrar
              </div>
              <div className="absolute right-1 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black text-white flex items-center justify-center overflow-hidden transition-transform duration-500 ease-out group-hover:translate-x-[-3px]">
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </div>
            </div>

            <span className="font-mono text-[10px] text-zinc-500 tracking-widest uppercase">
              CLIQUE OU TOQUE EM QUALQUER LUGAR DA TELA
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
