import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import IntroCurtain from './components/reactbits/IntroCurtain';
import InvertFluidCursor from './components/reactbits/InvertFluidCursor';
import SolareOrbCanvas from './components/reactbits/SolareOrbCanvas';
import SolareNavbar from './components/SolareNavbar';
import Hero from './components/Hero';
import SkillsKeypad from './components/SkillsKeypad';
import PortfolioShowcase from './components/PortfolioShowcase';
import Contact from './components/Contact';

export default function App() {
  const [introEntered, setIntroEntered] = useState(false);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-white selection:text-black antialiased overflow-x-hidden">
      {/* Intro Welcome Curtain with tap/click anywhere to enter */}
      <AnimatePresence>
        {!introEntered && (
          <IntroCurtain onEnter={() => setIntroEntered(true)} />
        )}
      </AnimatePresence>

      {/* Fluid Invert-Color Cursor (Difference Blend Mode) */}
      <InvertFluidCursor />

      {/* 3D Glass Refraction Orb & Kinetic Mesh Background */}
      <SolareOrbCanvas />

      {/* Main Experience */}
      <div className="relative z-10">
        <SolareNavbar />
        <main>
          <Hero />
          {/* 3D Isometric Keypad Skills Section */}
          <SkillsKeypad />
          {/* Real Cases & Interactive Lab */}
          <PortfolioShowcase />
          {/* Contact Sanctuary */}
          <Contact />
        </main>
      </div>
    </div>
  );
}
