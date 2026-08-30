import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SolareButton from './reactbits/SolareButton';
import TiltedCard from './reactbits/TiltedCard';

export default function PortfolioShowcase() {
  const cases = [
    {
      title: 'Prospectly',
      subtitle: 'SaaS B2B & Motor de Prospecção',
      description: 'Landing Page e aplicação web de alta conversão para aceleração de prospecção corporativa B2B. Tipografia precisa, micro-animações 60fps e arquitetura pensada para tráfego pago e captação qualificada.',
      image: '/prospectly-screenshot.png',
      url: 'https://prospectly-tau.vercel.app/',
      tags: ['REACT', 'TYPESCRIPT', 'SAAS B2B', 'HIGH CONVERSION'],
      stats: [
        { label: 'TAXA DE RETENÇÃO', val: '78%' },
        { label: 'PERFORMANCE', val: '100/100' },
        { label: 'QUALIFICAÇÃO', val: 'B2B Leads' }
      ]
    },
    {
      title: 'Sr. & Sra. Massas',
      subtitle: 'Gastronomia & Delivery Artesanal',
      description: 'Plataforma web gastronômica de alto luxo com cardápio dinâmico, fotografia apetitosa em altíssima resolução e integração de pedidos instantâneos via WhatsApp. Construído com performance extrema e mobile-first.',
      image: '/sresramassas.jpg',
      url: 'https://sresramassas.lovable.app',
      tags: ['REACT', 'TAILWIND CSS', 'CARDÁPIO DIGITAL', 'WHATSAPP CHECKOUT'],
      stats: [
        { label: 'PAGESPEED', val: '99/100' },
        { label: 'TEMPO DE LOAD', val: '0.8s' },
        { label: 'CONVERSÃO', val: '+45%' }
      ]
    }
  ];

  return (
    <section id="portfolio" className="w-full max-w-[1450px] mx-auto px-6 sm:px-12 lg:px-20 py-28 text-white relative">
      
      {/* Section Header */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 mb-16 gap-6"
      >
        <div>
          <span className="font-mono text-xs text-zinc-400 tracking-[0.25em] uppercase block mb-2">
            SELECTED RELEASES
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-display tracking-tight text-white uppercase">
            Cases em Destaque
          </h2>
        </div>
      </motion.div>

      {/* CASES SHOWCASE WITH 3D TILT EFFECT */}
      <div className="space-y-24">
        {cases.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <TiltedCard 
              maxTilt={10} 
              glare={true} 
              scale={1.01}
              className="p-6 sm:p-10 lg:p-12 rounded-3xl border border-white/15 bg-zinc-950/80 backdrop-blur-xl shadow-[0_25px_60px_rgba(0,0,0,0.8)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Column: Case Information */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
                  <div>
                    <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display uppercase tracking-tight text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs text-zinc-400 uppercase tracking-widest mb-6">
                      {project.subtitle}
                    </p>

                    <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-normal mb-8">
                      {project.description}
                    </p>

                    {/* Metrics Row */}
                    <div className="grid grid-cols-3 gap-3 border-y border-white/10 py-4 mb-8">
                      {project.stats.map((s) => (
                        <div key={s.label}>
                          <p className="font-mono text-[10px] text-zinc-500 uppercase">{s.label}</p>
                          <p className="font-display font-bold text-sm sm:text-base text-white">{s.val}</p>
                        </div>
                      ))}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[10px] text-zinc-400 px-3 py-1 rounded-full border border-white/10 bg-white/[0.02]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Visit Website Button */}
                  <div>
                    <SolareButton href={project.url} variant="light">
                      Acessar Projeto
                    </SolareButton>
                  </div>
                </div>

                {/* Right Column: High-End Interactive 3D Mockup Viewport */}
                <div className="lg:col-span-7">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block relative rounded-2xl overflow-hidden border border-white/20 bg-zinc-950 p-2 shadow-2xl transition-all duration-500 hover:border-white/50"
                    style={{ transform: 'translateZ(30px)' }}
                  >
                    {/* Browser Bar */}
                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 mb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-700 group-hover:bg-red-500 transition-colors" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-700 group-hover:bg-yellow-500 transition-colors" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-700 group-hover:bg-green-500 transition-colors" />
                      </div>
                      <span className="font-mono text-[10px] text-zinc-400 truncate max-w-xs">
                        {project.url}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>

                    {/* Image Presentation */}
                    <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-black">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                    </div>
                  </a>
                </div>
              </div>
            </TiltedCard>
          </motion.div>
        ))}

        {/* Custom Project Full-Width Hero Card with 3D Tilt */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <TiltedCard maxTilt={6} glare={true} scale={1.01} className="p-8 sm:p-14 text-center rounded-3xl border border-white/15 bg-gradient-to-b from-zinc-900/80 to-zinc-950/90 shadow-2xl">
            <div className="flex flex-col items-center justify-center space-y-6">
              <span className="font-mono text-xs text-zinc-400 tracking-[0.3em] uppercase">
                NEXT CASE STUDY
              </span>
              <h3 className="text-3xl sm:text-5xl font-extrabold font-display uppercase tracking-tight max-w-2xl text-white">
                Pronto para ter um site desse nível no seu negócio?
              </h3>
              <p className="text-zinc-400 text-sm sm:text-base max-w-xl leading-relaxed">
                Desenvolvo projetos sob medida com foco obsessivo em design, velocidade e geração de receita.
              </p>
              <SolareButton
                href="https://wa.me/5531971880711?text=Olá%20Matheus!%20Quero%20um%20site%20exclusivo%20para%20o%20meu%20negócio."
                variant="light"
              >
                Iniciar Conversa no WhatsApp
              </SolareButton>
            </div>
          </TiltedCard>
        </motion.div>
      </div>

    </section>
  );
}
