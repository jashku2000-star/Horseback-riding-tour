import { motion } from 'motion/react';
import { Clock, ChevronRight } from 'lucide-react';
import { Translation } from '../translations';

interface ToursProps {
  t: Translation['tours'];
}

export default function Tours({ t }: ToursProps) {
  const images = [
    "https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505832018823-50331d70d237?q=80&w=2016&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop"
  ];

  return (
    <section id="tours" className="section-padding bg-warm-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-khaki uppercase tracking-widest font-bold text-xs mb-4 block">
              Curated Expeditions
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-brown leading-tight">
              {t.title}
            </h2>
          </div>
          <p className="text-olive max-w-md italic">
            "Experience the raw beauty of the Silk Road highlands with our specialized equestrian routes."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.items.map((tour, idx) => (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="premium-card group"
            >
              <div className="aspect-[4/5] overflow-hidden relative">
                <img
                  src={images[idx % images.length]}
                  alt={tour.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-khaki">
                  Level: Advanced
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 text-olive text-xs mb-3">
                  <Clock className="w-3 h-3" />
                  <span>{tour.duration}</span>
                </div>
                <h3 className="text-2xl text-brown mb-3 group-hover:text-khaki transition-colors">
                  {tour.name}
                </h3>
                <p className="text-sm text-olive/80 leading-relaxed mb-6">
                  {tour.description}
                </p>
                <button className="text-xs uppercase tracking-widest font-bold text-khaki border-b border-khaki/30 pb-1 hover:border-khaki transition-colors flex items-center gap-2">
                  Learn More
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
