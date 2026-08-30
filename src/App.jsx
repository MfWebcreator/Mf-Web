import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import IntroCurtain from './components/reactbits/IntroCurtain';
import InvertFluidCursor from './components/reactbits/InvertFluidCursor';
import SolareOrbCanvas from './components/reactbits/SolareOrbCanvas';
import SolareNavbar from './components/SolareNavbar';
import Hero from './components/Hero';
import SkillsKeypad from './components/SkillsKeypad';
import PortfolioShowcase from './components/PortfolioShowcase';
import Contact from './components/Contact';

function MainApp() {
  const [introEntered, setIntroEntered] = useState(false);
  const { theme } = useTheme();

  return (
    <div className={`relative min-h-screen transition-colors duration-500 antialiased overflow-x-hidden ${
      theme === 'light' 
        ? 'bg-zinc-100 text-zinc-900 selection:bg-black selection:text-white' 
        : 'bg-black text-white selection:bg-white selection:text-black'
    }`}>
      {/* Intro Welcome Curtain */}
      <AnimatePresence>
        {!introEntered && (
          <IntroCurtain onEnter={() => setIntroEntered(true)} />
        )}
      </AnimatePresence>

      {/* Fluid Invert-Color Cursor */}
      <InvertFluidCursor />

      {/* 3D Glass Refraction Orb Background */}
      <SolareOrbCanvas />

      {/* Main Experience */}
      <div className="relative z-10">
        <SolareNavbar />
        <main>
          <Hero />
          <SkillsKeypad />
          <PortfolioShowcase />
          <Contact />
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainApp />
    </ThemeProvider>
  );
}
