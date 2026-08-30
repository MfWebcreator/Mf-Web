import React from 'react';

export default function SolareButton({ 
  children, 
  href, 
  onClick, 
  className = "", 
  variant = "light", // 'light' or 'dark'
  target = "_blank",
  rel = "noopener noreferrer"
}) {
  const isLight = variant === "light";

  const Comp = href ? 'a' : 'button';

  return (
    <Comp
      href={href}
      onClick={onClick}
      target={href ? target : undefined}
      rel={href ? rel : undefined}
      className={`group relative inline-flex items-center h-12 rounded-full cursor-pointer select-none transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] ${className}`}
    >
      {/* Button Text Pill */}
      <div 
        className={`flex items-center h-full pl-6 pr-14 text-xs font-mono tracking-widest uppercase font-semibold transition-all duration-500 rounded-full ${
          isLight 
            ? 'bg-white text-[#070e24] group-hover:bg-slate-100 shadow-[0_0_20px_rgba(255,255,255,0.2)]' 
            : 'bg-[#0f1d4a] text-white border border-slate-600/70 group-hover:border-slate-400 group-hover:bg-[#162760]'
        }`}
      >
        {children}
      </div>

      {/* Signature Sliding Circle Arrow */}
      <div 
        className={`absolute right-1 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full flex items-center justify-center overflow-hidden transition-transform duration-500 ease-out group-hover:translate-x-[-4px] ${
          isLight ? 'bg-[#070e24] text-white' : 'bg-white text-[#070e24]'
        }`}
      >
        <div className="relative w-3.5 h-3.5 flex items-center justify-center overflow-hidden">
          <svg 
            viewBox="0 0 10 10" 
            fill="none" 
            className="w-3 h-3 absolute transition-transform duration-500 ease-out group-hover:translate-x-[150%]"
          >
            <path 
              d="M0 5.625L7.625 5.625L4.125 9.125L5 10L10 5L5 0L4.125 0.875L7.625 4.375L0 4.375L0 5.625Z" 
              fill="currentColor"
            />
          </svg>
          <svg 
            viewBox="0 0 10 10" 
            fill="none" 
            className="w-3 h-3 absolute transition-transform duration-500 ease-out -translate-x-[150%] group-hover:translate-x-0"
          >
            <path 
              d="M0 5.625L7.625 5.625L4.125 9.125L5 10L10 5L5 0L4.125 0.875L7.625 4.375L0 4.375L0 5.625Z" 
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
    </Comp>
  );
}
