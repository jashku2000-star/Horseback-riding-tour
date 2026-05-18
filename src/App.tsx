/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { translations, Language } from './translations';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Tours from './components/Tours';
import BookingForm from './components/BookingForm';
import MapSection from './components/MapSection';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Language>('RU');
  const t = translations[lang];

  return (
    <div className="relative selection:bg-khaki selection:text-white">
      <Navbar currentLang={lang} onLangChange={setLang} t={t.nav} />
      
      <main>
        <Hero t={t.hero} />
        <About t={t.about} />
        
        {/* Gallery Preview Section */}
        <section id="gallery" className="section-padding bg-warm-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-khaki uppercase tracking-widest font-bold text-xs mb-4 block">
                Visual Stories
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl text-brown leading-tight">
                Gallery
              </h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[600px]">
              <div className="col-span-2 row-span-2 premium-card group">
                <img 
                  src="https://images.unsplash.com/photo-1549413203-9ef2f9fe41dd?q=80&w=1974&auto=format&fit=crop" 
                  alt="Gallery 1" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="premium-card group">
                <img 
                  src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop" 
                  alt="Gallery 2" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="premium-card group">
                <img 
                  src="https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1904&auto=format&fit=crop" 
                  alt="Gallery 3" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="col-span-2 premium-card group">
                <img 
                  src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=2074&auto=format&fit=crop" 
                  alt="Gallery 4" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>

        <Tours t={t.tours} />

        {/* Reviews Section - Content could be translated but for brevity using names & quotes */}
        <section className="section-padding bg-beige relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-khaki/5 rounded-full -mr-48 -mt-48 blur-3xl"></div>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-khaki uppercase tracking-widest font-bold text-xs mb-4 block">
                Kind Words
              </span>
              <h2 className="text-4xl md:text-5xl text-brown leading-tight">
                Guest Reviews
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "Alexander Smith", city: "London", quote: "The most spiritual experience of my life. Riding through the Tien Shan mountains felt like traveling back in time." },
                { name: "Elena Petrova", city: "Moscow", quote: "Premium service at every step. The horses are magnificent and so well cared for. Truly a luxury club." },
                { name: "Sarah Johnson", city: "Bern", quote: "I've ridden horses all over the world, but the Issyk-Kul shore sunrise ride is unparalleled. Highly recommended." }
              ].map((rev, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-10 rounded-[32px] border border-brown/5 shadow-sm hover:shadow-xl transition-shadow duration-500"
                >
                  <div className="flex gap-1 text-khaki mb-6">
                    {[...Array(5)].map((_, j) => <span key={j}>★</span>)}
                  </div>
                  <p className="text-olive italic mb-8 leading-relaxed">"{rev.quote}"</p>
                  <div>
                    <h4 className="font-bold text-brown uppercase tracking-tighter text-sm">{rev.name}</h4>
                    <p className="text-[10px] text-khaki font-bold uppercase tracking-widest">{rev.city}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <BookingForm t={t.booking} tours={t.tours.items} />
        
        <MapSection t={t.contacts} />
      </main>

      <Footer t={t.contacts} nav={t.nav} />

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/996555123456" 
        target="_blank" 
        rel="noopener noreferrer"
        className="whatsapp-float group"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute right-full mr-4 bg-white text-brown px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-xl border border-brown/5 pointer-events-none">
          Contact us on WhatsApp
        </span>
      </a>
    </div>
  );
}

