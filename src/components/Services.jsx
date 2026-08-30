import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Rocket, Store, Globe, Gauge, CheckCircle2, ArrowUpRight } from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';

export default function Services() {
  const services = [
    {
      icon: Rocket,
      iconColor: 'text-blue-400',
      badge: 'MAIS PROCURADO',
      title: 'Landing Pages de Alta Conversão',
      description: 'Páginas de vendas e captura estrategicamente estruturadas para transformar visitantes em clientes qualificados e maximizar o ROI de anúncios.',
      features: [
        'Copywriting e estrutura persuasiva',
        'Carregamento instantâneo (< 1.5s)',
        'Integração direta com WhatsApp e CRM',
        'Design 100% responsivo para mobile'
      ],
      linkText: 'Solicitar Landing Page'
    },
    {
      icon: Store,
      iconColor: 'text-indigo-400',
      badge: 'GASTRONOMIA & NEGÓCIOS',
      title: 'Sites Institucionais & Negócios Locais',
      description: 'Construa autoridade inquestionável com um site que apresenta seus serviços, cardápios interativos, catálogo de produtos e localização.',
      features: [
        'Cardápios digitais e pedidos dinâmicos',
        'Galeria de fotos imersiva em alta resolução',
        'Otimização para busca local no Google',
        'Painel intuitivo e moderno'
      ],
      linkText: 'Criar Site Institucional'
    },
    {
      icon: Globe,
      iconColor: 'text-cyan-400',
      badge: 'MODERNO & ESCALÁVEL',
      title: 'Aplicações Web & SaaS Interativos',
      description: 'Desenvolvimento de sistemas sob medida com interfaces fluidas, dashboards inteligentes, autenticação segura e conexão com banco de dados.',
      features: [
        'Arquitetura React moderna e modular',
        'Transições e micro-interações fluidas',
        'Integrações com APIs e Supabase/Backend',
        'Experiência de usuário (UI/UX) premium'
      ],
      linkText: 'Desenvolver Aplicação'
    },
    {
      icon: Gauge,
      iconColor: 'text-emerald-400',
      badge: 'PERFORMANCE & SEO',
      title: 'Redesign & Otimização de Performance',
      description: 'Seu site atual está lento ou com visual desatualizado? Transformo seu site em uma máquina moderna com pontuação 99+ no Google PageSpeed.',
      features: [
        'Auditoria completa de performance e SEO',
        'Modernização visual com design futurista',
        'Otimização de imagens e scripts',
        'Melhoria drástica nas taxas de conversão'
      ],
      linkText: 'Otimizar Meu Site'
    },
  ];

  return (
    <section id="services" className="relative py-24 px-4 sm:px-6 lg:px-12">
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
            <span>ESPECIALIDADES & SOLUÇÕES</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white mb-4"
          >
            Como posso ajudar seu negócio
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-white/60 leading-relaxed"
          >
            Cada projeto é desenvolvido de forma única, com foco em estética visual de alto padrão, código limpo e resultados reais de conversão.
          </motion.p>
        </div>

        {/* Services Grid with SpotlightCard */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <SpotlightCard className="p-7 sm:p-9 h-full flex flex-col justify-between group">
                  <div>
                    {/* Top Row: Icon and Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:border-blue-500/40 transition-all duration-300">
                        <Icon className={`w-6 h-6 ${service.iconColor}`} />
                      </div>
                      <span className="font-mono text-[10px] tracking-wider px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-white/60">
                        {service.badge}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-3 group-hover:text-blue-300 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-white/60 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-2.5 mb-8">
                      {service.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2.5 text-xs sm:text-sm text-white/75">
                          <CheckCircle2 className="w-4 h-4 text-blue-400/80 flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA link */}
                  <a
                    href="https://wa.me/5511999999999?text=Ol%C3%A1%20Matheus!%20Tenho%20interesse%20no%20servi%C3%A7o%20de%20"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full pt-4 border-t border-white/10 text-xs font-mono tracking-wider text-white/70 group-hover:text-white transition-colors"
                  >
                    <span>{service.linkText}</span>
                    <ArrowUpRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </a>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
