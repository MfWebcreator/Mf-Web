import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SolareButton from './reactbits/SolareButton';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const text = `Olá Matheus! Me chamo ${formData.name} (${formData.email}). Mensagem: ${formData.message}`;
    window.open(`https://wa.me/5531971880711?text=${encodeURIComponent(text)}`, '_blank');
  };

  const socialLinks = [
    { name: 'WhatsApp', href: 'https://wa.me/5531971880711?text=Olá%20Matheus!%20Gostaria%20de%20conversar%20sobre%20um%20projeto.', handle: '(31) 97188-0711' },
    { name: 'Instagram', href: 'https://instagram.com/mf.webrg', handle: '@mf.webrg' },
  ];

  return (
    <section id="contact" className="w-full max-w-[1450px] mx-auto px-6 sm:px-12 lg:px-20 pt-20 pb-24 text-white">
      
      {/* Centered Editorial Header */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8 }}
        className="border-b border-white/10 pb-10 mb-16 text-center max-w-3xl mx-auto"
      >
        <span className="font-mono text-xs text-zinc-400 tracking-[0.3em] uppercase block mb-3">
          GET IN TOUCH
        </span>
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold font-display tracking-tight text-white uppercase">
          Vamos Criar Algo <br />
          <span className="text-zinc-500">Inesquecível.</span>
        </h2>
      </motion.div>

      {/* Main Centered Direct Contact Form */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto space-y-12 text-center"
      >
        <form onSubmit={handleContactSubmit} className="space-y-8 text-left">
          <div className="space-y-2">
            <label className="font-mono text-xs text-zinc-400 uppercase tracking-widest block text-center">
              Seu Nome
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Alexander Silva"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-transparent border-b border-white/20 py-3 text-lg text-white placeholder-zinc-700 outline-none focus:border-white transition-colors text-center"
            />
          </div>

          <div className="space-y-2">
            <label className="font-mono text-xs text-zinc-400 uppercase tracking-widest block text-center">
              Seu E-mail
            </label>
            <input
              type="email"
              required
              placeholder="exemplo@empresa.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-transparent border-b border-white/20 py-3 text-lg text-white placeholder-zinc-700 outline-none focus:border-white transition-colors text-center"
            />
          </div>

          <div className="space-y-2">
            <label className="font-mono text-xs text-zinc-400 uppercase tracking-widest block text-center">
              Sobre o Projeto
            </label>
            <textarea
              rows={4}
              required
              placeholder="Descreva brevemente seu objetivo, prazos ou expectativas..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-transparent border-b border-white/20 py-3 text-lg text-white placeholder-zinc-700 outline-none resize-none focus:border-white transition-colors text-center"
            />
          </div>

          <div className="pt-4 flex justify-center">
            <SolareButton variant="light">
              Enviar Mensagem para o WhatsApp
            </SolareButton>
          </div>
        </form>

        {/* Centered Social Links List - Only WhatsApp and Instagram (@mf.webrg) */}
        <div className="pt-10 border-t border-white/10">
          <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block mb-6 text-center">
            CHANNELS
          </span>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {socialLinks.map((s) => (
              <motion.a
                whileHover={{ y: -2, scale: 1.05 }}
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-zinc-300 hover:text-white flex items-center justify-center gap-2 border border-white/15 px-6 py-3 rounded-full bg-white/[0.03] backdrop-blur-md group transition-all duration-300 hover:border-white/40 shadow-lg"
              >
                <span className="font-bold">{s.name}:</span>
                <span className="text-zinc-400 group-hover:text-zinc-200">{s.handle}</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Discrete Luxury Footer */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-zinc-500 gap-4"
      >
        <span>© 2026 MF-WEB — MATHEUS FELIPE. ALL RIGHTS RESERVED.</span>
        <span>ARCHITECTED WITH REACT & 60FPS PRECISION</span>
      </motion.div>
    </section>
  );
}
