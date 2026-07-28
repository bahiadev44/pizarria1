import { motion } from 'framer-motion';
import { Home, Utensils, HeartHandshake, Users } from 'lucide-react';

const FEATURES = [
  { icon: Home, label: 'Ambiente', sub: 'Acolhedor' },
  { icon: Utensils, label: 'Comida', sub: 'Caseira' },
  { icon: HeartHandshake, label: 'Atendimento', sub: 'Especial' },
  { icon: Users, label: 'Empresa que acolhe', sub: 'a comunidade' },
];

export default function About() {
  return (
    <div id="sobre" className="flex flex-col h-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-2 mb-1"
      >
        <h2 className="font-playfair text-beige-50 text-2xl md:text-3xl font-bold">
          Sobre Nós
        </h2>
        <span>🌵</span>
      </motion.div>
      <div className="w-12 h-0.5 bg-gold mb-5" />

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="text-beige-100/60 text-sm md:text-base leading-relaxed font-light"
      >
        A Nordestina Restaurante e Cachaçaria nasceu do amor pela culinária nordestina e da vontade
        de criar um espaço acolhedor para reunir amigos e famílias. Aqui você encontra pratos
        feitos com ingredientes selecionados, muito sabor e aquele tempero que lembra casa de vó.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="grid grid-cols-4 gap-2 md:gap-4 mt-8"
      >
        {FEATURES.map((f, i) => (
          <div key={f.label} className="flex flex-col items-center text-center gap-2">
            <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center">
              <f.icon size={22} className="text-gold" />
            </div>
            <div>
              <p className="text-beige-50 text-xs font-medium leading-tight">{f.label}</p>
              <p className="text-beige-100/40 text-xs leading-tight">{f.sub}</p>
            </div>
          </div>
        ))}
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.35 }}
        onClick={() => document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' })}
        className="mt-8 px-6 py-3 rounded-lg gold-gradient text-dark font-semibold text-sm w-fit hover:opacity-90 transition-opacity"
      >
        Saiba Mais Sobre Nós
      </motion.button>
    </div>
  );
}
