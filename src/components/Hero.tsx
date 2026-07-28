import { motion } from 'framer-motion';
import { Star, UtensilsCrossed, CalendarHeart } from 'lucide-react';
import { RESTAURANT } from '@/data';

export default function Hero() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="inicio" className="relative w-full overflow-hidden" style={{ height: '90vh', minHeight: 620 }}>
      {/* Background image - real restaurant photo */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="A Nordestina Restaurante"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/85 via-dark/50 to-dark/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-transparent to-dark/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end section-padding pb-16 md:pb-20">
        <div className="max-w-[1600px] mx-auto w-full">
          {/* Slogan */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-inter text-gold text-sm md:text-base tracking-[0.05em] mb-4 flex items-center gap-2"
          >
            O melhor da culinária nordestina <span>🌵</span>
          </motion.p>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 40, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-playfair leading-[1.05] max-w-3xl"
          >
            <span className="block text-beige-50 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold">
              Sabores que contam histórias.
            </span>
            <span className="block text-gold text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mt-1">
              Momentos que ficam.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-5 max-w-md text-beige-100/70 text-base md:text-lg font-inter font-light leading-relaxed"
          >
            Comida nordestina de verdade, ambiente acolhedor<br />
            e aquele atendimento que faz você se sentir em casa.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <button
              onClick={() => scrollTo('#cardapio')}
              className="group relative overflow-hidden px-7 py-3.5 rounded-lg gold-gradient text-dark font-semibold text-sm tracking-wide flex items-center gap-2 shadow-lg shadow-gold/20 hover:shadow-gold/40 transition-shadow duration-500"
            >
              <UtensilsCrossed size={17} />
              <span className="relative z-10">Ver Cardápio</span>
              <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </button>
            <button
              onClick={() => scrollTo('#contato')}
              className="group px-7 py-3.5 rounded-lg border border-beige-50/30 text-beige-50 font-medium text-sm tracking-wide flex items-center gap-2 hover:border-beige-50/60 transition-colors duration-500"
            >
              <CalendarHeart size={17} />
              Reservar Mesa
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
