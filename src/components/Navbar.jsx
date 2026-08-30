import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Code2 } from 'lucide-react';
import Magnet from './reactbits/Magnet';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex justify-center px-4 sm:px-6 pt-4 transition-all duration-300">
      <nav
        className={`w-full max-w-[1450px] flex items-center justify-between px-6 py-3.5 rounded-2xl transition-all duration-300 ${
          isScrolled
            ? 'bg-[#060609]/80 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-black/60'
            : 'bg-white/[0.02] backdrop-blur-md border border-white/5'
        }`}
      >
        {/* Brand / Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 p-[1px] shadow-lg shadow-violet-500/20 group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-[#08080c] rounded-[11px] flex items-center justify-center">
              <span className="font-mono font-bold text-xs bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">
                MF
              </span>
            </div>
          </div>
          <span className="font-display font-bold text-base tracking-tight text-white group-hover:text-violet-400 transition-colors">
            MF-WEB
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/5 rounded-full px-3 py-1.5 backdrop-blur-md">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 rounded-full text-xs font-mono text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Action Button (WhatsApp CTA) */}
        <div className="hidden sm:flex items-center gap-3">
          <Magnet magnetStrength={0.3}>
            <a
              href="https://wa.me/5511999999999?text=Ol%C3%A1%20Matheus!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20a%20cria%C3%A7%C3%A3o%20de%20um%20site."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-violet-600 border border-white/10 hover:border-violet-500 text-white text-xs font-mono tracking-wider uppercase shadow-lg shadow-black/40 transition-all duration-300"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </Magnet>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:text-white"
          aria-label="Abrir menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-4 right-4 bg-[#08080c]/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-5 shadow-2xl md:hidden z-50 flex flex-col gap-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-mono text-white/80 hover:text-white hover:bg-white/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/5511999999999?text=Ol%C3%A1%20Matheus!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20a%20cria%C3%A7%C3%A3o%20de%20um%20site."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 text-center py-3 rounded-xl bg-violet-600 text-white text-xs font-mono uppercase tracking-wider font-semibold shadow-lg shadow-violet-500/25"
            >
              Get in Touch
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
