import { motion } from 'framer-motion';
import { MapPin, Clock, DollarSign, Instagram } from 'lucide-react';
import { RESTAURANT } from '@/data';

const INFO = [
  {
    icon: MapPin,
    label: 'Onde estamos',
    lines: [`${RESTAURANT.address.street}`, `Jd. Terras do Sul, SJC - SP`],
  },
  {
    icon: Clock,
    label: 'Horário de funcionamento',
    lines: ['Ter a Dom: 11h00 às 23h00', '(Segunda: Fechado)'],
  },
  {
    icon: DollarSign,
    label: 'Faixa de preço',
    lines: [RESTAURANT.priceRange],
  },
  {
    icon: Instagram,
    label: 'Siga-nos',
    lines: [RESTAURANT.instagram],
    href: RESTAURANT.instagramUrl,
  },
];

export default function InfoBar() {
  return (
    <div className="bg-dark-100/80 border-y border-gold/10">
      <div className="section-padding py-8 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
          {INFO.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex items-start gap-3"
            >
              <item.icon size={20} className="text-gold mt-0.5 shrink-0" />
              <div>
                <p className="text-gold text-xs tracking-wide mb-1 font-medium">{item.label}</p>
                {item.lines.map((line) =>
                  item.href ? (
                    <a key={line} href={item.href} target="_blank" rel="noreferrer"
                      className="block text-beige-100/80 text-sm hover:text-gold transition-colors">
                      {line}
                    </a>
                  ) : (
                    <p key={line} className="text-beige-100/80 text-sm">{line}</p>
                  )
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
