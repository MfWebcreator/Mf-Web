import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SolareButton from './reactbits/SolareButton';

export default function SolareNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Intro', href: '#home' },
    { label: 'Skills', href: '#skills' },
    { label: 'Cases', href: '#portfolio' },
    { label: 'Contato', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-12 py-5 flex items-center justify-between pointer-events-none">
      {/* Minimalist MF-WEB Monogram Logo */}
      <a 
        href="#home" 
        className="pointer-events-auto flex items-center gap-3 group select-none"
      >
        <div className="w-9 h-9 rounded-xl border border-white/20 bg-zinc-950 flex items-center justify-center font-display font-extrabold text-xs tracking-tighter text-white group-hover:border-white group-hover:bg-white group-hover:text-black transition-all duration-300 shadow-xl">
          MF
        </div>
        <div className="flex flex-col">
          <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-white leading-none">
            MF — WEB
          </span>
          <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest leading-tight mt-0.5">
            DIGITAL STUDIO
          </span>
        </div>
      </a>

      {/* Center Nav Links with Casa Di Solare Double Line Animation */}
      <nav className="pointer-events-auto hidden md:flex items-center gap-7 px-6 py-2 rounded-full border border-white/15 bg-black/70 backdrop-blur-xl shadow-2xl">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="font-mono text-xs text-zinc-400 hover:text-white uppercase tracking-widest transition-colors relative py-1 group"
          >
            <span>{item.label}</span>
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
          </a>
        ))}
      </nav>

      {/* Right Action Button with real WhatsApp */}
      <div className="pointer-events-auto">
        <SolareButton
          href="https://wa.me/5531971880711?text=Olá%20Matheus!%20Gostaria%20de%20um%20projeto%20exclusivo."
          variant="light"
        >
          Iniciar Projeto
        </SolareButton>
      </div>
    </header>
  );
}
