import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Instagram, MessageCircle } from 'lucide-react';
import { RESTAURANT } from '@/data';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Cardápio', href: '#cardapio' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Eventos', href: '#eventos' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Contato', href: '#contato' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-dark/95 backdrop-blur-xl border-b border-gold/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="section-padding flex items-center justify-between max-w-[1600px] mx-auto">
        {/* Logo */}
        <button onClick={() => handleNav('#inicio')} className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg shadow-gold/20 group-hover:scale-110 transition-transform duration-500">
            <img src="/logo.png" alt="A Nordestina Logo" className="w-8 h-8 rounded-full object-cover" />
          </div>
          <div className="flex flex-col leading-none text-left">
            <span className="font-playfair text-base md:text-lg font-semibold tracking-wide text-beige-50">
              A Nordestina
            </span>
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.25em] text-gold/80">
              Restaurante · Cachaçaria
            </span>
          </div>
        </button>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="relative px-4 py-2 text-sm font-inter text-beige-100/80 hover:text-gold transition-colors duration-300 group"
            >
              {link.label}
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-px bg-gold transition-all duration-300 group-hover:w-1/2" />
            </button>
          ))}
        </div>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={RESTAURANT.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold/80 hover:bg-gold hover:text-dark hover:border-gold transition-all duration-300"
            aria-label="Instagram"
          >
            <Instagram size={18} />
          </a>
          <a
            href={RESTAURANT.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold/80 hover:bg-gold hover:text-dark hover:border-gold transition-all duration-300"
            aria-label="WhatsApp"
          >
            <MessageCircle size={18} />
          </a>
          <button
            onClick={() => handleNav('#contato')}
            className="relative overflow-hidden px-6 py-2.5 rounded-full gold-gradient text-dark font-semibold text-sm tracking-wide group"
          >
            <span className="relative z-10">Reservar Mesa</span>
            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden w-10 h-10 flex items-center justify-center text-gold"
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-dark/98 backdrop-blur-xl border-t border-gold/10"
          >
            <div className="section-padding py-6 flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNav(link.href)}
                  className="text-left py-3 text-beige-100/90 hover:text-gold transition-colors border-b border-gold/5"
                >
                  {link.label}
                </motion.button>
              ))}
              <div className="flex gap-3 mt-4">
                <a
                  href={RESTAURANT.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 rounded-full border border-gold/20 text-center text-gold"
                >
                  Instagram
                </a>
                <a
                  href={RESTAURANT.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 rounded-full gold-gradient text-dark font-semibold text-center"
                >
                  WhatsApp
                </a>
              </div>
              <button
                onClick={() => handleNav('#contato')}
                className="mt-3 py-3.5 rounded-full gold-gradient text-dark font-semibold"
              >
                Reservar Mesa
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
