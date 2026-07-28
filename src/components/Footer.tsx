import { motion } from 'framer-motion';
import { Instagram, MessageCircle, MapPin, Phone, Clock } from 'lucide-react';
import { RESTAURANT } from '@/data';

export default function Footer() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer id="contato" className="bg-dark border-t border-gold/10">
      <div className="section-padding py-12 max-w-[1600px] mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full flex items-center justify-center shadow-lg shadow-gold/20">
                <img src="/logo.png" alt="A Nordestina Logo" className="w-10 h-10 rounded-full object-cover" />
              </div>
              <div>
                <p className="font-playfair text-xl text-beige-50 font-semibold leading-none">A Nordestina</p>
                <p className="text-[10px] uppercase tracking-[0.25em] text-gold/80">Restaurante · Cachaçaria</p>
              </div>
            </div>
            <p className="text-beige-100/40 text-xs leading-relaxed max-w-xs">
              {RESTAURANT.slogan}. Comida caseira, ambiente acolhedor e a tradição nordestina em São José dos Campos.
            </p>
            <div className="flex gap-3 mt-5">
              <a href={RESTAURANT.instagramUrl} target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded-full border border-gold/20 flex items-center justify-center text-gold/70 hover:bg-gold hover:text-dark hover:border-gold transition-all duration-300"
                aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href={RESTAURANT.whatsappUrl} target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded-full border border-gold/20 flex items-center justify-center text-gold/70 hover:bg-gold hover:text-dark hover:border-gold transition-all duration-300"
                aria-label="WhatsApp">
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold/60 mb-4">Navegação</p>
            <div className="grid grid-cols-2 gap-1">
              {[
                { label: 'Início', href: '#inicio' },
                { label: 'Sobre Nós', href: '#sobre' },
                { label: 'Cardápio', href: '#cardapio' },
                { label: 'Galeria', href: '#galeria' },
                { label: 'Eventos', href: '#eventos' },
                { label: 'Avaliações', href: '#avaliacoes' },
                { label: 'Contato', href: '#contato' },
              ].map((n) => (
                <button
                  key={n.href}
                  onClick={() => scrollTo(n.href)}
                  className="text-left text-beige-100/40 hover:text-gold transition-colors text-sm py-1"
                >
                  {n.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold/60 mb-4">Fale conosco</p>
            <div className="space-y-3">
              <a href={`tel:+55${RESTAURANT.phoneDigits}`} className="flex items-center gap-3 text-beige-100/50 hover:text-gold transition-colors text-sm">
                <Phone size={15} className="text-gold shrink-0" />
                {RESTAURANT.phone}
              </a>
              <a href={RESTAURANT.whatsappUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-beige-100/50 hover:text-gold transition-colors text-sm">
                <MessageCircle size={15} className="text-gold shrink-0" />
                WhatsApp
              </a>
              <div className="flex items-start gap-3 text-beige-100/50 text-sm">
                <MapPin size={15} className="text-gold shrink-0 mt-0.5" />
                <span>{RESTAURANT.address.street}, {RESTAURANT.address.district}, {RESTAURANT.address.city}</span>
              </div>
              <div className="flex items-start gap-3 text-beige-100/50 text-sm">
                <Clock size={15} className="text-gold shrink-0 mt-0.5" />
                <span>Ter–Sáb: 11h–23h · Dom: 11h–18h</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 border-t border-gold/10 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-beige-100/30 text-xs">
            © {new Date().getFullYear()} {RESTAURANT.fullName}. Todos os direitos reservados.
          </p>
          <p className="text-beige-100/30 text-xs">
            O melhor da culinária nordestina 🌵
          </p>
        </div>
      </div>
    </footer>
  );
}
