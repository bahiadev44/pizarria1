import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import { RESTAURANT } from '@/data';

export default function Location() {
  return (
    <section className="relative section-padding py-24 md:py-32 bg-dark-100/30">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-gold text-xs uppercase tracking-[0.35em] font-inter"
            >
              Localização
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-4 font-playfair text-4xl md:text-5xl lg:text-6xl text-beige-50 font-medium leading-tight"
            >
              Venha nos <span className="italic gold-text">visitar</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-8 flex items-start gap-4 p-6 rounded-2xl border border-gold/10 bg-dark-200/40"
            >
              <MapPin size={22} className="text-gold mt-1 shrink-0" />
              <div>
                <p className="text-beige-50 font-medium text-lg">{RESTAURANT.address.street}</p>
                <p className="text-beige-100/60 text-sm mt-1">{RESTAURANT.address.district}</p>
                <p className="text-beige-100/60 text-sm">{RESTAURANT.address.city}</p>
                <p className="text-beige-100/40 text-xs mt-1">{RESTAURANT.address.zip}</p>
              </div>
            </motion.div>

            <motion.a
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              href={RESTAURANT.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 group relative overflow-hidden inline-flex items-center gap-2 px-7 py-3.5 rounded-full gold-gradient text-dark font-semibold tracking-wide shadow-xl shadow-gold/20"
            >
              <Navigation size={18} />
              Como chegar
              <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </motion.a>
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-square lg:aspect-[4/3] rounded-3xl overflow-hidden border border-gold/20 group"
          >
            <iframe
              title="Localização A Nordestina"
              src="https://www.google.com/maps?q=Av.+Fusanobu+Yokota,+31,+Jardim+Terras+do+Sul,+São+José+dos+Campos+-+SP&output=embed"
              className="w-full h-full grayscale contrast-125 brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-gold/20 rounded-3xl pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
