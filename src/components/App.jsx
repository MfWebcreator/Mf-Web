import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import IntroCurtain from './components/reactbits/IntroCurtain';
import MouseLightTrail from './components/reactbits/MouseLightTrail';
import SolareOrbCanvas from './components/reactbits/SolareOrbCanvas';
import SolareNavbar from './components/SolareNavbar';
import Hero from './components/Hero';
import PortfolioShowcase from './components/PortfolioShowcase';
import Contact from './components/Contact';

export default function App() {
  const [introEntered, setIntroEntered] = useState(false);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-white selection:text-black antialiased overflow-x-hidden">
      {/* Intro Welcome Curtain with scroll-to-enter */}
      <AnimatePresence>
        {!introEntered && (
          <IntroCurtain onEnter={() => setIntroEntered(true)} />
        )}
      </AnimatePresence>

      {/* Luminous Silver Mouse Light Trail Effect */}
      <MouseLightTrail />

      {/* 3D Glass Refraction Orb & Kinetic Mesh Canvas */}
      <SolareOrbCanvas />

      {/* Main Experience */}
      <div className="relative z-10">
        <SolareNavbar />
        <main>
          <Hero />
          <PortfolioShowcase />
          <Contact />
        </main>
      </div>
    </div>
  );
}
