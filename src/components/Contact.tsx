import { motion } from 'framer-motion';
import { Phone, MessageCircle, Instagram, MapPin, Clock } from 'lucide-react';
import { RESTAURANT, HOURS } from '@/data';

export default function Contact() {
  return (
    <section id="contato" className="relative section-padding py-24 md:py-32">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: heading + contacts */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-gold text-xs uppercase tracking-[0.35em] font-inter"
            >
              Contato
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-4 font-playfair text-4xl md:text-5xl lg:text-6xl text-beige-50 font-medium leading-tight"
            >
              Reserve sua <span className="italic gold-text">mesa</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 text-beige-100/60 text-lg font-light leading-relaxed max-w-md"
            >
              Fale com a gente pelo WhatsApp para reservas, eventos ou qualquer dúvida. Será um prazer receber você.
            </motion.p>

            <div className="mt-10 space-y-4">
              {[
                { icon: Phone, label: 'Telefone', value: RESTAURANT.phone, href: `tel:+55${RESTAURANT.phoneDigits}` },
                { icon: MessageCircle, label: 'WhatsApp', value: RESTAURANT.phone, href: RESTAURANT.whatsappUrl },
                { icon: Instagram, label: 'Instagram', value: RESTAURANT.instagram, href: RESTAURANT.instagramUrl },
                {
                  icon: MapPin,
                  label: 'Endereço',
                  value: `${RESTAURANT.address.street}, ${RESTAURANT.address.district}`,
                  href: RESTAURANT.mapsUrl,
                },
              ].map((c, i) => (
                <motion.a
                  key={c.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 p-4 rounded-2xl border border-gold/10 hover:border-gold/30 hover:bg-dark-200/40 transition-all duration-500"
                >
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 group-hover:scale-110 transition-all duration-500">
                    <c.icon size={20} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-gold/70">{c.label}</p>
                    <p className="text-beige-50 font-medium">{c.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right: hours */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="p-8 md:p-10 rounded-3xl border border-gold/10 bg-gradient-to-b from-dark-200/40 to-dark/40 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 mb-8">
              <Clock size={22} className="text-gold" />
              <h3 className="font-playfair text-2xl text-beige-50 font-medium">Horário de funcionamento</h3>
            </div>
            <div className="space-y-1">
              {HOURS.map((h) => (
                <div
                  key={h.day}
                  className={`flex items-center justify-between py-3.5 border-b border-gold/5 ${
                    h.closed ? 'opacity-50' : ''
                  }`}
                >
                  <span className="text-beige-100/70 font-medium">{h.day}</span>
                  <span className={`text-sm ${h.closed ? 'text-red-400/70' : 'text-gold'}`}>
                    {h.hours}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-8 p-4 rounded-2xl bg-gold/5 border border-gold/10">
              <p className="text-beige-100/50 text-sm leading-relaxed">
                <span className="text-gold font-medium">Dica:</span> nos finais de semana e feriados
                recomendamos reservar com antecedência para garantir sua mesa.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
