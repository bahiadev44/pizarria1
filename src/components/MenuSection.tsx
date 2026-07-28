import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { MENU } from '@/data';

const TAG_STYLES: Record<string, string> = {
  'Mais vendido': 'bg-gold/20 text-gold border-gold/30',
  'Especial da Casa': 'bg-amber-500/10 text-amber-300 border-amber-400/20',
  'Novo': 'bg-emerald-500/10 text-emerald-300 border-emerald-400/20',
};

export default function MenuSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div id="cardapio" className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-5 shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="font-playfair text-beige-50 text-2xl md:text-3xl font-bold">
              Destaques do Cardápio
            </h2>
          </div>
          <div className="w-12 h-0.5 bg-gold" />
        </div>
        <button className="flex items-center gap-1 text-gold text-sm hover:text-gold-300 transition-colors whitespace-nowrap">
          Ver cardápio completo <ChevronRight size={16} />
        </button>
      </div>

      {/* Horizontal scroll */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto hide-scrollbar pb-2 -mx-1 px-1"
      >
        {MENU.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            className="group relative rounded-xl overflow-hidden border border-gold/10 bg-dark-100/60 hover:border-gold/30 transition-all duration-500 flex flex-col shrink-0 w-[200px] md:w-[220px]"
          >
            {/* Image */}
            <div className="relative h-36 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-200/60 to-transparent" />
              {item.tag && (
                <span
                  className={`absolute top-2 left-2 px-2.5 py-0.5 rounded-full text-[10px] font-medium border backdrop-blur-sm ${TAG_STYLES[item.tag]}`}
                >
                  {item.tag}
                </span>
              )}
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-1">
              <h3 className="font-playfair text-beige-50 text-base font-medium leading-snug mb-1">
                {item.name}
              </h3>
              <p className="text-beige-100/40 text-xs leading-relaxed line-clamp-3 flex-1">
                {item.description}
              </p>
              <p className="mt-3 font-playfair gold-text font-semibold text-lg">{item.price}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
