import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import SolareButton from './reactbits/SolareButton';

export default function SolareNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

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
        <div className={`w-9 h-9 rounded-xl border flex items-center justify-center font-display font-extrabold text-xs tracking-tighter transition-all duration-300 shadow-xl ${
          theme === 'light'
            ? 'border-black/20 bg-black text-white hover:bg-zinc-800'
            : 'border-white/20 bg-zinc-950 text-white hover:border-white hover:bg-white hover:text-black'
        }`}>
          MF
        </div>
        <div className="flex flex-col">
          <span className={`font-display font-extrabold text-lg sm:text-xl tracking-tight leading-none ${
            theme === 'light' ? 'text-black' : 'text-white'
          }`}>
            MF — WEB
          </span>
          <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest leading-tight mt-0.5">
            DIGITAL STUDIO
          </span>
        </div>
      </a>

      {/* Center Nav Links */}
      <nav className={`pointer-events-auto hidden md:flex items-center gap-7 px-6 py-2 rounded-full border backdrop-blur-xl shadow-2xl transition-colors duration-300 ${
        theme === 'light'
          ? 'border-black/10 bg-white/80 text-black shadow-zinc-300/50'
          : 'border-white/15 bg-black/70 text-white shadow-black'
      }`}>
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={`font-mono text-xs uppercase tracking-widest transition-colors relative py-1 group ${
              theme === 'light' ? 'text-zinc-600 hover:text-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <span>{item.label}</span>
            <span className={`absolute bottom-0 left-0 w-0 h-[1px] transition-all duration-300 group-hover:w-full ${
              theme === 'light' ? 'bg-black' : 'bg-white'
            }`} />
          </a>
        ))}
      </nav>

      {/* Right Action Button & Theme Toggle */}
      <div className="pointer-events-auto flex items-center gap-3">
        {/* Theme Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          aria-label="Alternar tema claro/escuro"
          className={`p-2.5 rounded-full border transition-all duration-300 flex items-center justify-center ${
            theme === 'light'
              ? 'border-black/15 bg-white text-black hover:bg-zinc-100 shadow-md'
              : 'border-white/15 bg-zinc-950 text-white hover:bg-zinc-900 shadow-xl'
          }`}
        >
          {theme === 'light' ? (
            <Moon className="w-4 h-4 text-black" />
          ) : (
            <Sun className="w-4 h-4 text-amber-300" />
          )}
        </motion.button>

        <SolareButton
          href="https://wa.me/5531971880711?text=Olá%20Matheus!%20Gostaria%20de%20um%20projeto%20exclusivo."
          variant={theme === 'light' ? 'dark' : 'light'}
        >
          Iniciar Projeto
        </SolareButton>
      </div>
    </header>
  );
}
