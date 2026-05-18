import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { Translation } from '../translations';

interface AboutProps {
  t: Translation['about'];
}

export default function About({ t }: AboutProps) {
  return (
    <section id="about" className="section-padding bg-beige">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Oval mask effect described in recipe 12 / premium style */}
          <div className="aspect-[4/5] overflow-hidden rounded-[200px] border-8 border-white shadow-2xl relative">
            <img
              src="https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?q=80&w=2071&auto=format&fit=crop"
              alt="Elite Horse in Kyrgyzstan"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-khaki rounded-full hidden md:flex items-center justify-center p-8 text-white uppercase tracking-tighter text-center font-bold text-lg leading-none shadow-xl rotate-12">
            15 Years of Excellence
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-khaki uppercase tracking-widest font-bold text-xs mb-4 block">
            Premium Experience
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-brown mb-8 leading-tight">
            {t.title}
          </h2>
          <p className="text-lg text-olive leading-relaxed mb-10">
            {t.description}
          </p>

          <div className="space-y-6">
            {t.features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <Check className="w-5 h-5 text-khaki" />
                </div>
                <span className="text-brown font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
