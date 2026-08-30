import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Star, Quote } from 'lucide-react';
import SpotlightCard from './reactbits/SpotlightCard';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Equipe Sr. & Sra. Massas',
      role: 'Gastronomia Artesanal',
      content: 'O Matheus elevou o padrão da nossa presença digital! O site ficou lindo, com cardápio super intuitivo e nossos clientes elogiam muito a facilidade de pedir pelo WhatsApp.',
      rating: 5,
    },
    {
      name: 'Time Prospectly',
      role: 'SaaS B2B & Prospecção',
      content: 'Trabalho impecável na landing page. As animações ficaram extremamente fluidas sem comprometer em nada a velocidade do site. A taxa de conversão aumentou logo na primeira semana!',
      rating: 5,
    },
    {
      name: 'Cliente Parceiro',
      role: 'Negócios Digitais',
      content: 'Atenção aos detalhes fora da curva. O suporte, os prazos e a qualidade do código entregue pelo Matheus foram excepcionais. Recomendo de olhos fechados!',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="relative py-24 px-4 sm:px-6 lg:px-12 bg-black/20">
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
            <span>PROVA SOCIAL & AVALIAÇÕES</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white mb-4"
          >
            O que dizem sobre meu trabalho
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-white/60 leading-relaxed"
          >
            A satisfação dos clientes e o resultado nos negócios são as maiores prioridades de cada entrega.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <SpotlightCard className="p-7 h-full flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-blue-400/30 group-hover:text-blue-400/60 transition-colors" />
                  </div>

                  <p className="text-sm text-white/80 leading-relaxed mb-6 italic">
                    "{review.content}"
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-sm text-white shadow-md">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{review.name}</h4>
                    <p className="text-xs font-mono text-white/40">{review.role}</p>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
