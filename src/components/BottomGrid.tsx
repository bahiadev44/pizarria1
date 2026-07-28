import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, MapPin, Navigation, ZoomIn, X, Cake, PartyPopper, Briefcase, Users } from 'lucide-react';
import { REVIEWS, RESTAURANT } from '@/data';

const AMBIENT_PHOTOS = [
  'https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=800',
];

const EVENTS = [
  { icon: Cake, title: 'Aniversários' },
  { icon: PartyPopper, title: 'Confraternizações' },
  { icon: Briefcase, title: 'Eventos Corporativos' },
  { icon: Users, title: 'Reuniões de Família' },
];

function AmbienteCol() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  return (
    <div id="galeria" className="flex flex-col h-full">
      <h3 className="font-playfair text-beige-50 text-xl md:text-2xl font-bold leading-snug mb-2">
        Ambiente que faz você se sentir em casa
      </h3>
      <div className="w-10 h-0.5 bg-gold mb-4" />
      <p className="text-beige-100/50 text-sm leading-relaxed flex-1">
        Espaço amplo, decorado com elementos que valorizam nossa cultura nordestina e perfeito para qualquer ocasião.
      </p>
      <button
        onClick={() => document.querySelector('#galeria')?.scrollIntoView({ behavior: 'smooth' })}
        className="mt-5 px-5 py-2.5 rounded-lg border border-gold/40 text-gold text-sm font-medium hover:bg-gold/10 transition-colors w-fit"
      >
        Ver Galeria
      </button>
      <div className="mt-5 grid grid-cols-2 gap-2">
        {AMBIENT_PHOTOS.map((src, i) => (
          <button
            key={i}
            onClick={() => setLightbox(src)}
            className="group relative aspect-video rounded-xl overflow-hidden"
          >
            <img
              src={src}
              alt={`Ambiente ${i + 1}`}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/30 transition-colors duration-500 flex items-center justify-center">
              <ZoomIn size={18} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] bg-dark/95 flex items-center justify-center p-6"
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-5 right-5 w-10 h-10 rounded-full border border-gold/30 text-gold flex items-center justify-center hover:bg-gold hover:text-dark transition-colors"
            >
              <X size={18} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={lightbox}
              alt="Ambiente"
              className="max-w-full max-h-[80vh] rounded-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function EventosCol() {
  return (
    <div id="eventos" className="flex flex-col h-full">
      <h3 className="font-playfair text-beige-50 text-xl md:text-2xl font-bold leading-snug mb-2">
        Eventos e Celebrações
      </h3>
      <div className="w-10 h-0.5 bg-gold mb-4" />
      <p className="text-beige-100/50 text-sm leading-relaxed mb-5">
        Aniversários, confraternizações, eventos corporativos e muito mais. Fale com a gente e faça seu evento aqui!
      </p>
      <div className="space-y-3 flex-1">
        {EVENTS.map((ev) => (
          <div key={ev.title} className="flex items-center gap-3 p-3 rounded-xl border border-gold/10 hover:border-gold/30 transition-colors">
            <div className="w-9 h-9 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
              <ev.icon size={18} className="text-gold" />
            </div>
            <span className="text-beige-100/70 text-sm">{ev.title}</span>
          </div>
        ))}
      </div>
      <a
        href={`${RESTAURANT.whatsappUrl}?text=Olá! Gostaria de solicitar orçamento para um evento.`}
        target="_blank"
        rel="noreferrer"
        className="mt-5 px-5 py-2.5 rounded-lg gold-gradient text-dark text-sm font-semibold w-fit flex items-center gap-2"
      >
        Solicitar Orçamento 💌
      </a>
    </div>
  );
}

function ReviewsCol() {
  const review = REVIEWS[0];
  return (
    <div id="avaliacoes" className="flex flex-col h-full">
      <h3 className="font-playfair text-beige-50 text-xl md:text-2xl font-bold leading-snug mb-2">
        O que dizem nossos clientes
      </h3>
      <div className="w-10 h-0.5 bg-gold mb-4" />
      <Quote size={32} className="text-gold/30 mb-3" />
      <p className="text-beige-100/70 text-sm leading-relaxed flex-1">
        {review.text}
      </p>
      <div className="mt-5 flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={16} className="fill-gold text-gold" />
        ))}
      </div>
      <p className="mt-2 text-beige-100/50 text-sm">– {review.name}</p>

      {/* More reviews preview */}
      <div className="mt-6 space-y-3">
        {REVIEWS.slice(1, 3).map((r) => (
          <div key={r.name} className="p-3 rounded-xl border border-gold/10 bg-dark-200/30">
            <p className="text-beige-100/60 text-xs leading-relaxed line-clamp-2">"{r.text}"</p>
            <p className="text-beige-100/40 text-xs mt-1.5">— {r.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function LocationCol() {
  return (
    <div className="flex flex-col h-full">
      <h3 className="font-playfair text-beige-50 text-xl md:text-2xl font-bold leading-snug mb-2">
        Venha nos visitar!
      </h3>
      <div className="w-10 h-0.5 bg-gold mb-4" />
      <div className="relative rounded-xl overflow-hidden aspect-video mb-4 group">
        <iframe
          title="Mapa A Nordestina"
          src="https://www.google.com/maps?q=Av.+Fusanobu+Yokota,+31,+São+José+dos+Campos&output=embed"
          className="w-full h-full grayscale contrast-110 brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="absolute inset-0 ring-1 ring-inset ring-gold/20 rounded-xl pointer-events-none" />
      </div>
      <div className="flex items-start gap-2 text-beige-100/60 text-sm">
        <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
        <div>
          <p>{RESTAURANT.address.street}</p>
          <p>{RESTAURANT.address.district}, {RESTAURANT.address.city}</p>
        </div>
      </div>
      <a
        href={RESTAURANT.mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-5 px-5 py-2.5 rounded-lg border border-gold/40 text-gold text-sm font-medium hover:bg-gold/10 transition-colors w-fit flex items-center gap-2"
      >
        <Navigation size={15} /> Como Chegar
      </a>
    </div>
  );
}

export default function BottomGrid() {
  return (
    <section className="bg-dark-100/40 border-t border-gold/10">
      <div className="section-padding py-16 md:py-20 max-w-[1600px] mx-auto">
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 lg:gap-10">
          {[AmbienteCol, EventosCol, ReviewsCol, LocationCol].map((Col, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col"
            >
              <Col />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
