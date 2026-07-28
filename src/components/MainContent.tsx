import { motion } from 'framer-motion';
import About from '@/components/About';
import MenuSection from '@/components/MenuSection';

export default function MainContent() {
  return (
    <section className="section-padding py-16 md:py-20 max-w-[1600px] mx-auto">
      <div className="grid lg:grid-cols-[2fr_3fr] gap-10 lg:gap-16 items-start">
        {/* About */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <About />
        </motion.div>

        {/* Menu Highlights */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <MenuSection />
        </motion.div>
      </div>
    </section>
  );
}
