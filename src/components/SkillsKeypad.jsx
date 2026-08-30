import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SkillsKeypad() {
  const [activeKey, setActiveKey] = useState(null);
  const [pressedKeyId, setPressedKeyId] = useState(null);

  const keysData = [
    // Row 1
    { id: 'react', label: '⚛', name: 'React.js', quote: "Building fluid reactive components with ultimate drip; no cap.", bg: 'bg-[#00D8FF]', text: 'text-black', shadow: '#0099b8' },
    { id: 'next', label: 'N', name: 'Next.js', quote: "Server-side rendering so fast it bends spacetime.", bg: 'bg-black text-white border border-white/20', text: 'text-white', shadow: '#111111' },
    { id: 'ts', label: 'TS', name: 'TypeScript', quote: "Any? Nah, strict mode only. Zero runtime bugs tolerated.", bg: 'bg-[#3178C6]', text: 'text-white', shadow: '#1e4e84' },
    { id: 'js', label: 'JS', name: 'JavaScript', quote: "The OG engine that powers the modern web universe.", bg: 'bg-[#F7DF1E]', text: 'text-black', shadow: '#bfa70d' },
    { id: 'vite', label: '⚡', name: 'Vite', quote: "Instant server start & lightning fast HMR.", bg: 'bg-[#646CFF]', text: 'text-white', shadow: '#3c43ad' },

    // Row 2
    { id: 'node', label: '⬢', name: 'Node.js', quote: "JavaScript said 'sike, I'm backend now', deadass!", bg: 'bg-[#339933]', text: 'text-white', shadow: '#1e5f1e' },
    { id: 'express', label: 'ex', name: 'Express.js', quote: "Fast, unopinionated, minimalist web framework.", bg: 'bg-[#18181B]', text: 'text-white border border-white/20', shadow: '#09090b' },
    { id: 'tailwind', label: '≈', name: 'Tailwind CSS', quote: "Utility classes go brrr. Crafting pure UI perfection.", bg: 'bg-[#06B6D4]', text: 'text-black', shadow: '#088094' },
    { id: 'css', label: 'CSS3', name: 'CSS3 / Sass', quote: "60fps transitions, cubic-bezier curves and luxury aesthetics.", bg: 'bg-[#264DE4]', text: 'text-white', shadow: '#142a87' },
    { id: 'html', label: '5', name: 'HTML5 Semantic', quote: "Clean DOM architecture built for absolute accessibility & SEO.", bg: 'bg-[#E34F26]', text: 'text-white', shadow: '#8a2b10' },

    // Row 3
    { id: 'framer', label: '▲', name: 'Framer Motion', quote: "Physics-based spring animations and buttery smooth gestures.", bg: 'bg-[#FF0055]', text: 'text-white', shadow: '#990033' },
    { id: 'git', label: '⌥', name: 'Git Versioning', quote: "Clean git commits, branch management and CI/CD pipelines.", bg: 'bg-[#F05032]', text: 'text-white', shadow: '#962b18' },
    { id: 'github', label: '🐙', name: 'GitHub', quote: "Continuous integration, collaborative dev & open source.", bg: 'bg-[#24292E]', text: 'text-white border border-white/20', shadow: '#101214' },
    { id: 'docker', label: '🐳', name: 'Docker', quote: "Containerized environments running identical anywhere.", bg: 'bg-[#2496ED]', text: 'text-white', shadow: '#115b94' },
    { id: 'aws', label: 'aws', name: 'AWS Cloud', quote: "Scalable cloud infrastructure deployed with high availability.", bg: 'bg-[#FF9900]', text: 'text-black', shadow: '#a36200' },

    // Row 4
    { id: 'vercel', label: '▲', name: 'Vercel Edge', quote: "Global edge CDN deployment with sub-10ms response times.", bg: 'bg-white text-black', text: 'text-black', shadow: '#94a3b8' },
    { id: 'mongo', label: '🍃', name: 'MongoDB', quote: "Flexible document databases for agile data pipelines.", bg: 'bg-[#47A248]', text: 'text-white', shadow: '#225e23' },
    { id: 'postgres', label: '🐘', name: 'PostgreSQL', quote: "Rock-solid relational integrity with ACID compliance.", bg: 'bg-[#336791]', text: 'text-white', shadow: '#1a374f' },
    { id: 'wordpress', label: 'W', name: 'WordPress / CMS', quote: "Custom headless architectures & intuitive client portals.", bg: 'bg-[#21759B]', text: 'text-white', shadow: '#0e4158' },
    { id: 'linux', label: '🐧', name: 'Linux / Bash', quote: "Terminal mastery, shell scripting and automated server ops.", bg: 'bg-[#18181B]', text: 'text-white border border-white/20', shadow: '#000000' },
  ];

  const defaultKey = keysData[0]; // React
  const currentKey = activeKey || defaultKey;

  // Keyboard physical key listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      const char = e.key.toLowerCase();
      const match = keysData.find(k => 
        k.id.includes(char) || k.name.toLowerCase().includes(char)
      );
      if (match) {
        setActiveKey(match);
        setPressedKeyId(match.id);
        setTimeout(() => setPressedKeyId(null), 250);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="skills" className="w-full max-w-[1450px] mx-auto px-4 sm:px-12 lg:px-20 py-20 sm:py-28 text-white relative overflow-hidden select-none">
      
      {/* Title & Hint */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12 sm:mb-16"
      >
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold font-display tracking-tight text-white uppercase drop-shadow-[0_0_25px_rgba(255,255,255,0.2)]">
          SKILLS
        </h2>
        <p className="font-mono text-xs sm:text-sm text-zinc-400 mt-2 tracking-widest">
          (hint: toque ou passe o dedo nas teclas)
        </p>
      </motion.div>

      {/* Main Grid: Dynamic Quote + 3D Isometric Keypad */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* Dynamic Witty Commentary & Tech Details */}
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 flex flex-col justify-center space-y-4 order-2 lg:order-1"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentKey.id}
              initial={{ opacity: 0, x: -20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="space-y-3 p-5 sm:p-6 rounded-2xl border border-white/10 bg-zinc-950/80 backdrop-blur-xl shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${currentKey.bg} ${currentKey.text}`}>
                  {currentKey.label}
                </span>
                <h3 className="font-display font-extrabold text-xl sm:text-3xl text-white">
                  {currentKey.name}
                </h3>
              </div>
              <p className="font-mono text-xs sm:text-base text-zinc-300 leading-relaxed italic">
                "{currentKey.quote}"
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="font-mono text-[10px] sm:text-xs text-zinc-500 tracking-wider text-center lg:text-left">
            ✦ PBT MECHANICAL SWITCH SIMULATION — PASSIVE 60FPS
          </div>
        </motion.div>

        {/* Deep 3D Isometric Keypad (Mobile Responsive Scaling) */}
        <motion.div 
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex items-center justify-center py-4 sm:py-6 perspective-[1500px] sm:perspective-[2000px] overflow-hidden order-1 lg:order-2"
        >
          <motion.div 
            animate={{ 
              y: [0, -6, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="p-4 sm:p-8 md:p-12 rounded-3xl bg-zinc-950 border border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.9)] transition-transform duration-500 max-w-full"
            style={{
              transform: 'rotateX(50deg) rotateZ(-35deg)',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* 5x4 Grid of Mechanical Keycaps */}
            <div 
              className="grid grid-cols-5 gap-2 sm:gap-4 md:gap-5"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {keysData.map((key, i) => {
                const isPressed = pressedKeyId === key.id;
                const isHovered = activeKey?.id === key.id;

                return (
                  <motion.button
                    key={key.id}
                    initial={{ opacity: 0, z: 100 }}
                    whileInView={{ opacity: 1, z: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.02 }}
                    onMouseEnter={() => setActiveKey(key)}
                    onTouchStart={() => setActiveKey(key)}
                    onMouseDown={() => setPressedKeyId(key.id)}
                    onMouseUp={() => setPressedKeyId(null)}
                    onClick={() => setActiveKey(key)}
                    className={`interactive-key relative flex flex-col items-center justify-center w-10 sm:w-16 md:w-24 h-10 sm:h-16 md:h-24 rounded-xl sm:rounded-2xl font-bold transition-all duration-[80ms] cursor-pointer select-none ${key.bg} ${key.text}`}
                    style={{
                      boxShadow: isPressed || isHovered
                        ? `-2px 2px 0 ${key.shadow}, -2px 4px 10px rgba(0,0,0,0.5)`
                        : `-6px 8px 0 ${key.shadow}, -8px 12px 20px rgba(0,0,0,0.6)`,
                      transform: isPressed || isHovered
                        ? 'translateZ(2px) translate(2px, -2px)'
                        : 'translateZ(16px) translate(0px, 0px)',
                    }}
                    title={key.name}
                  >
                    {/* Keycap top surface bevel */}
                    <div className="absolute inset-1 sm:inset-1.5 rounded-lg sm:rounded-xl bg-white/15 pointer-events-none" />
                    
                    {/* Icon / Label */}
                    <span className="text-sm sm:text-xl md:text-3xl font-extrabold relative z-10">
                      {key.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

      </div>

    </section>
  );
}
