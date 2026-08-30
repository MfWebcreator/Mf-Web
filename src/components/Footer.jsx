import React from 'react';
import { ArrowUp, Code2, Heart } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 px-4 sm:px-6 lg:px-12 border-t border-white/5 bg-[#050507]">
      <div className="w-full max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
            <Code2 className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <span className="font-display font-bold text-sm tracking-tight text-white">
            MF-WEB
          </span>
          <span className="text-white/20">|</span>
          <span className="text-xs text-white/50">
            Criador de Sites
          </span>
        </div>

        {/* Center Credits */}
        <div className="text-center text-xs text-white/40 font-mono flex items-center gap-1.5">
          <span>© 2026 MF-WEB — Desenvolvido por</span>
          <span className="text-white/80 font-medium">Matheus Felipe</span>
        </div>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.02] hover:bg-white/10 text-xs font-mono text-white/60 hover:text-white transition-all duration-200"
        >
          <span>Voltar ao topo</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>

      </div>
    </footer>
  );
}
