import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { REVIEWS, RESTAURANT } from '@/data';

export default function Reviews() {
  return (
    <section id="avaliacoes" className="relative section-padding py-24 md:py-32">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-gold text-xs uppercase tracking-[0.35em] font-inter"
          >
            Avaliações
          </motion.span>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-6 flex items-center justify-center gap-4"
          >
            <span className="font-playfair text-6xl md:text-7xl gold-text font-semibold">
              {RESTAURANT.rating}
            </span>
            <div className="flex flex-col items-start">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-gold text-gold" />
                ))}
              </div>
              <span className="text-beige-100/50 text-sm mt-1">no Google</span>
            </div>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 font-playfair text-3xl md:text-4xl lg:text-5xl text-beige-50 font-medium"
          >
            Quem vive, <span className="italic gold-text">recomenda</span>
          </motion.h2>
        </div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {REVIEWS.map((r, i) => (
            <motion.article
              key={r.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative p-7 rounded-3xl border border-gold/10 bg-gradient-to-b from-dark-200/40 to-dark/40 backdrop-blur-sm hover:border-gold/30 transition-all duration-500 card-glow"
            >
              <Quote size={28} className="text-gold/30 mb-4" />
              <p className="text-beige-100/70 text-sm leading-relaxed font-light mb-6">
                "{r.text}"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-gold/10">
                <div className="w-11 h-11 rounded-full gold-gradient flex items-center justify-center text-dark font-semibold text-sm">
                  {r.initials}
                </div>
                <div>
                  <p className="text-beige-50 font-medium text-sm">{r.name}</p>
                  <p className="text-beige-100/40 text-xs">{r.date}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
