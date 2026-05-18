import { motion } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';
import { Translation } from '../translations';

interface MapSectionProps {
  t: Translation['contacts'];
}

export default function MapSection({ t }: MapSectionProps) {
  return (
    <section className="bg-warm-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-[40px] overflow-hidden shadow-2xl border border-brown/5 relative group">
          <div className="absolute top-8 left-8 z-10 hidden md:block">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-brown/5 max-w-xs"
            >
              <h3 className="font-serif text-2xl text-brown mb-4">{t.location}</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-khaki shrink-0" />
                  <p className="text-sm text-olive leading-relaxed">{t.address}</p>
                </div>
                <a 
                  href="https://maps.app.goo.gl/3wGzFfL1Y8n7M9nS6" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full bg-khaki text-white py-3 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-brown transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  Open in Google Maps
                </a>
              </div>
            </motion.div>
          </div>

          <div className="h-[500px] w-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m13!1d11979.79469599694!2d77.5256285!3d42.1481177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3886478950bb0001%3A0x4a47d7924c58fc04!2sTamga%2C%20Kyrgyzstan!5e0!3m2!1sen!2skg!4v1716035000000!5m2!1sen!2skg"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
