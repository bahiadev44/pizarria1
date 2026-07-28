import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[200] bg-dark flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-2xl shadow-gold/30">
              <img src="/logo.png" alt="A Nordestina Logo" className="w-14 h-14 rounded-full object-cover" />
            </div>
            <p className="font-playfair text-beige-50 text-xl tracking-wide">A Nordestina</p>
            <p className="text-gold/70 text-[10px] uppercase tracking-[0.35em] mt-1">
              Restaurante · Cachaçaria
            </p>
          </motion.div>
          <div className="mt-8 w-40 h-px bg-dark-300 overflow-hidden rounded-full">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-1/2 gold-gradient"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
