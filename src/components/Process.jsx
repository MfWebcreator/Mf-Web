import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MessageSquareCode, Palette, Code, Rocket } from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';

export default function Process() {
  const steps = [
    {
      step: '01',
      icon: MessageSquareCode,
      title: 'Briefing & Estratégia',
      description: 'Entendimento profundo do seu negócio, público-alvo e objetivos para definir a melhor arquitetura de informação e posicionamento do site.',
    },
    {
      step: '02',
      icon: Palette,
      title: 'Design UI/UX & Prototipagem',
      description: 'Criação de um layout visual único, moderno e intuitivo, garantindo que cada elemento guie o usuário até a ação de compra ou contato.',
    },
    {
      step: '03',
      icon: Code,
      title: 'Desenvolvimento & Animações',
      description: 'Codificação com tecnologias de ponta (React, Tailwind, micro-animações 60fps), garantindo carregamento instantâneo e total responsividade.',
    },
    {
      step: '04',
      icon: Rocket,
      title: 'Otimização, Testes & Deploy',
      description: 'Testes rigorosos em múltiplos dispositivos, otimização de SEO para o Google, integração de domínio, SSL e lançamento oficial do site.',
    },
  ];

  return (
    <section id="process" className="relative py-24 px-4 sm:px-6 lg:px-12">
      <div className="w-full max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-4 text-xs font-mono text-white/70"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>METODOLOGIA DE TRABALHO</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white mb-4"
          >
            Como seu site sai do papel
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-white/60 leading-relaxed"
          >
            Um processo transparente e estruturado em 4 etapas para entregar excelência sem dores de cabeça.
          </motion.p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <SpotlightCard className="p-7 h-full flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-2xl font-black text-blue-400/40 group-hover:text-blue-400 transition-colors">
                        {item.step}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5 text-blue-400" />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold font-display text-white mb-2 group-hover:text-blue-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    <span className="font-mono text-[10px] text-white/40 uppercase tracking-wider">
                      Etapa {item.step}
                    </span>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
