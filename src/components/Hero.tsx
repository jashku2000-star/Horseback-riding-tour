import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { Translation } from '../translations';

interface HeroProps {
  t: Translation['hero'];
}

export default function Hero({ t }: HeroProps) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Hero Background using Picsum as fallback for generated images */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1598971861713-54ad16a7e718?q=80&w=2070&auto=format&fit=crop"
          alt="Kyrgyzstan Landscapes"
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-milk/80 uppercase tracking-[0.3em] font-sans text-xs mb-6 block">
            Kyrgyzstan, Issyk-Kul
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-serif leading-tight mb-8">
            {t.title}
          </h1>
          <p className="text-xl md:text-2xl text-milk/90 font-sans font-light max-w-2xl mx-auto mb-12">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="bg-khaki hover:bg-brown text-white px-10 py-5 rounded-full transition-all duration-300 font-sans tracking-wide text-sm uppercase flex items-center gap-3 group">
              {t.cta_book}
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="border border-white/30 hover:border-white text-white px-10 py-5 rounded-full transition-all duration-300 font-sans tracking-wide text-sm uppercase">
              {t.cta_tours}
            </button>
          </div>
        </motion.div>
      </div>

      {/* Aesthetic element: Vertical line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-24 bg-white/30"></div>
    </section>
  );
}
