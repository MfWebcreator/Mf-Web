import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ExternalLink, ArrowUpRight, CheckCircle, Code2, Globe2 } from 'lucide-react';
import TiltedCard from './reactbits/TiltedCard';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 'sresramassas',
      title: 'Sr. & Sra. Massas',
      category: 'gastronomia',
      categoryLabel: 'Gastronomia & Delivery',
      description: 'Website de alto padrão gastronômico com cardápio interativo, apresentação visual apetitosa de pratos artesanais, integração direta com WhatsApp para pedidos e experiência mobile imersiva.',
      image: '/sresramassas.jpg',
      tags: ['React', 'Tailwind CSS', 'Cardápio Digital', 'WhatsApp Checkout', 'UI/UX Gastronômico'],
      highlights: [
        'Cardápio digital dinâmico',
        'Botão de pedido instantâneo no WhatsApp',
        'Carregamento ultra-rápido de imagens',
        'Design elegante em tons escuros e dourados'
      ],
      liveUrl: 'https://sresramassas.com.br',
      isLive: true
    },
    {
      id: 'prospectly',
      title: 'Prospectly',
      category: 'saas',
      categoryLabel: 'SaaS & Prospecção B2B',
      description: 'Plataforma web moderna e landing page de alta conversão voltada para prospecção ativa de leads e aceleração comercial. Interface limpa, painéis informativos e captura qualificada.',
      image: '/Site.png',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'SaaS Landing Page', 'Alta Conversão'],
      highlights: [
        'Copywriting persuasivo focado em B2B',
        'Formulário inteligente de captação de leads',
        'Componentes interativos e micro-animações',
        'Otimizado para anúncios de tráfego pago'
      ],
      liveUrl: '#',
      isLive: true
    },
    {
      id: 'next-project',
      title: 'Seu Próximo Site de Sucesso',
      category: 'custom',
      categoryLabel: 'Projeto Personalizado',
      description: 'Transforme o seu projeto ou empresa no próximo case de sucesso do estúdio. Desenvolvido sob medida com as melhores tecnologias do mercado.',
      image: '/Ideia de site.png',
      tags: ['Design Exclusivo', '60fps Animations', 'SEO Google 99+', 'Alta Performance'],
      highlights: [
        'Identidade visual única e memorável',
        'Estrutura focada em geração de receita',
        'Suporte completo e acompanhamento',
        'Deploy na nuvem com certificado SSL'
      ],
      liveUrl: 'https://wa.me/5511999999999?text=Ol%C3%A1%20Matheus!%20Quero%20ser%20o%20pr%C3%B3ximo%20case%20de%20sucesso%20do%20MF-WEB!',
      isLive: false,
      isCta: true
    }
  ];

  const filters = [
    { key: 'all', label: 'Todos os Projetos' },
    { key: 'saas', label: 'Landing Pages & SaaS' },
    { key: 'gastronomia', label: 'Gastronomia & Negócios' },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter || p.category === 'custom');

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-12 bg-black/20">
      <div className="w-full max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-4 text-xs font-mono text-white/70"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>VITRINE DE CASES REAIS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white mb-4"
          >
            Projetos em Destaque
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-white/60 leading-relaxed"
          >
            Conheça alguns dos sites criados com foco obsessivo em design, fluidez e resultados de negócios.
          </motion.p>
        </div>

        {/* Filter Pills */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-2 p-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 ${
                  activeFilter === filter.key
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="h-full flex"
              >
                <TiltedCard className="p-6 h-full flex flex-col justify-between group border border-white/10 hover:border-blue-500/30">
                  <div>
                    {/* Project Image Preview */}
                    <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-[#0c0c12] border border-white/10 mb-5 group-hover:border-white/20 transition-colors">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = '/sresramassas.jpg';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      
                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white/90">
                          {project.categoryLabel}
                        </span>
                      </div>

                      {project.isLive && (
                        <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-green-500/20 backdrop-blur-md border border-green-500/30 text-[10px] font-mono text-green-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                          <span>NO AR</span>
                        </div>
                      )}
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-xl font-bold font-display text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-5 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Highlights */}
                    <div className="space-y-1.5 mb-6">
                      {project.highlights.slice(0, 3).map((h, i) => (
                        <div key={i} className="flex items-center gap-2 text-[11px] text-white/70">
                          <CheckCircle className="w-3.5 h-3.5 text-blue-400/80 flex-shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-md text-[10px] font-mono text-white/50 bg-white/[0.04] border border-white/5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Link */}
                  <div className="pt-4 border-t border-white/10">
                    <a
                      href={project.liveUrl}
                      target={project.liveUrl.startsWith('http') ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-semibold transition-all duration-300 ${
                        project.isCta
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20 hover:scale-[1.02]'
                          : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                      }`}
                    >
                      <span>{project.isCta ? 'Iniciar Meu Projeto' : 'Visualizar Detalhes'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </TiltedCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
