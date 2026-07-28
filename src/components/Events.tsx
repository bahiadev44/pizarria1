import { motion } from 'framer-motion';
import { Cake, PartyPopper, Briefcase, Users, type LucideIcon } from 'lucide-react';
import { EVENTS, RESTAURANT } from '@/data';

const ICONS: Record<string, LucideIcon> = {
  Cake,
  PartyPopper,
  Briefcase,
  Users,
};

export default function Events() {
  return (
    <section id="eventos" className="relative section-padding py-24 md:py-32 bg-dark-100/30 overflow-hidden">
      {/* Decorative */}
      <div className="absolute -top-40 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1600px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-gold text-xs uppercase tracking-[0.35em] font-inter"
            >
              Eventos
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-4 font-playfair text-4xl md:text-5xl lg:text-6xl text-beige-50 font-medium leading-tight"
            >
              Celebre seus <span className="italic gold-text">momentos</span> conosco
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 text-beige-100/60 text-lg font-light leading-relaxed"
            >
              Aniversários, confraternizações e encontros corporativos encontram aqui o cenário perfeito.
              Comida farta, atendimento atencioso e um ambiente que transforma qualquer ocasião em memória.
            </motion.p>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              onClick={() => document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-8 group relative overflow-hidden px-7 py-3.5 rounded-full gold-gradient text-dark font-semibold tracking-wide inline-flex items-center gap-2 shadow-xl shadow-gold/20"
            >
              Fazer uma reserva
              <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </motion.button>
          </div>

          {/* Right cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {EVENTS.map((ev, i) => {
              const Icon = ICONS[ev.icon];
              return (
                <motion.div
                  key={ev.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6 }}
                  className="group p-7 rounded-3xl border border-gold/10 bg-gradient-to-b from-dark-200/40 to-dark/40 backdrop-blur-sm hover:border-gold/30 transition-all duration-500 card-glow"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/20 group-hover:scale-110 transition-all duration-500">
                    <Icon size={26} className="text-gold" />
                  </div>
                  <h3 className="font-playfair text-2xl text-beige-50 font-medium mb-3">{ev.title}</h3>
                  <p className="text-beige-100/50 text-sm leading-relaxed">{ev.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
