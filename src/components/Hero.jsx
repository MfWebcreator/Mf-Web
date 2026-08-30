import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import TypewriterText from './reactbits/TypewriterText';
import RotatingText from './reactbits/RotatingText';
import SolareButton from './reactbits/SolareButton';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-between pt-24 sm:pt-32 pb-8 sm:pb-12 px-4 sm:px-12 lg:px-20 overflow-hidden">
      
      {/* Top Tagline / Status matching Solare */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 sm:pb-6 w-full"
      >
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span className="font-mono text-[10px] sm:text-xs text-zinc-300 tracking-[0.2em] sm:tracking-[0.25em] uppercase font-medium">
            <TypewriterText words={["MATHEUS FELIPE", "CRIADOR DE SITES DE ALTO IMPACTO", "DIGITAL ARCHITECT"]} />
          </span>
        </div>

        <div className="font-mono text-[10px] sm:text-xs text-zinc-500 tracking-widest uppercase hidden sm:block">
          BASED IN BRAZIL — WORLDWIDE DELIVERY
        </div>
      </motion.div>

      {/* Monumental Kinetic Headline matching Casa Di Solare Typography Scale */}
      <div className="my-auto py-8 sm:py-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-1"
        >
          <div className="overflow-hidden">
            <h1 className="text-[clamp(32px,8vw,110px)] font-extrabold font-display leading-[0.95] sm:leading-[0.92] tracking-[-0.04em] text-white uppercase select-none">
              Websites That
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1 className="text-[clamp(32px,8vw,110px)] font-extrabold font-display leading-[0.95] sm:leading-[0.92] tracking-[-0.04em] text-zinc-500 uppercase select-none hover:text-white transition-colors duration-500">
              Command
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1 className="text-[clamp(32px,8vw,110px)] font-extrabold font-display leading-[0.95] sm:leading-[0.92] tracking-[-0.04em] text-white uppercase select-none">
              Authority.
            </h1>
          </div>
        </motion.div>

        {/* Dynamic Rotating Tagline & Value Pitch */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
        >
          <div className="font-mono text-xs sm:text-base text-zinc-300 flex items-center gap-2">
            <span className="text-zinc-500">///</span>
            <RotatingText
              words={[
                "Landing Pages com Conversão Elevada",
                "Sites Gastronômicos & Experiências Visuais",
                "Aplicações Web Ultrarrápidas (PageSpeed 99+)",
                "Design UI/UX Imersivo de Nível Internacional"
              ]}
              interval={3200}
            />
          </div>
        </motion.div>

        {/* Call to Action Buttons with real WhatsApp */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
        >
          <SolareButton href="#portfolio" variant="light">
            Explorar Cases Reais
          </SolareButton>

          <SolareButton 
            href="https://wa.me/5531971880711?text=Olá%20Matheus!%20Gostaria%20de%20um%20orçamento%20para%20a%20criação%20de%20um%20site." 
            variant="dark"
          >
            Fazer Orçamento
          </SolareButton>
        </motion.div>
      </div>

      {/* Bottom Editorial Metrics & Scroll Bar without step numbers */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-white/10 text-zinc-400 font-mono text-[10px] sm:text-xs"
      >
        <div className="flex items-center gap-2 sm:gap-3">
          <span>PERFORMANCE OBSESSIVA (PAGESPEED 99+)</span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <span>ANIMAÇÕES 60FPS SEM TRAVAMENTOS</span>
        </div>

        <div className="flex items-center justify-between md:justify-end gap-3 cursor-pointer group"
          onClick={() => {
            document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="tracking-widest uppercase group-hover:text-white transition-colors">
            EXPLORAR SKILLS & CASES
          </span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-white" />
        </div>
      </motion.div>
    </section>
  );
}
