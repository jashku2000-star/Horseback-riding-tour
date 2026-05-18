import { Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { Translation } from '../translations';

interface FooterProps {
  t: Translation['contacts'];
  nav: Translation['nav'];
}

export default function Footer({ t, nav }: FooterProps) {
  return (
    <footer id="contacts" className="bg-brown text-milk pt-24 pb-12 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
        {/* Brand */}
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 border border-khaki flex items-center justify-center rounded-full">
              <span className="font-serif text-2xl font-bold italic text-khaki">K</span>
            </div>
            <span className="font-serif text-3xl tracking-tighter">Kungey Heritage</span>
          </div>
          <p className="text-milk/60 leading-relaxed font-light">
            Providing premium equestrian experiences in the most majestic corners of Kyrgyzstan since 2011. Join our legacy.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-milk/20 flex items-center justify-center hover:bg-khaki hover:border-khaki transition-all duration-300">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-milk/20 flex items-center justify-center hover:bg-khaki hover:border-khaki transition-all duration-300">
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm uppercase tracking-widest font-bold mb-8 text-khaki">Explore</h4>
          <ul className="space-y-4 text-milk/70 font-light">
            <li><a href="#" className="hover:text-white transition-colors">{nav.home}</a></li>
            <li><a href="#about" className="hover:text-white transition-colors">{nav.about}</a></li>
            <li><a href="#tours" className="hover:text-white transition-colors">{nav.tours}</a></li>
            <li><a href="#gallery" className="hover:text-white transition-colors">{nav.gallery}</a></li>
          </ul>
        </div>

        {/* Contact info */}
        <div className="lg:col-span-2">
          <h4 className="text-sm uppercase tracking-widest font-bold mb-8 text-khaki">{t.title}</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-khaki shrink-0 grow-0 mt-1" />
                <div>
                  <p className="font-bold text-sm uppercase tracking-tighter mb-1 opacity-50">Address</p>
                  <p className="text-milk/80">{t.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-khaki shrink-0 grow-0 mt-1" />
                <div>
                  <p className="font-bold text-sm uppercase tracking-tighter mb-1 opacity-50">Email</p>
                  <p className="text-milk/80">{t.email}</p>
                </div>
              </div>
            </div>
            
            <a 
              href="https://maps.app.goo.gl/3wGzFfL1Y8n7M9nS6" 
              target="_blank" 
              rel="noopener noreferrer"
              className="rounded-3xl overflow-hidden h-48 border border-milk/10 shadow-inner group relative block"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m13!1d11979.79469599694!2d77.5256285!3d42.1481177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3886478950bb0001%3A0x4a47d7924c58fc04!2sTamga%2C%20Kyrgyzstan!5e0!3m2!1sen!2skg!4v1716035000000!5m2!1sen!2skg"
                width="100%"
                height="100%"
                style={{ border: 0, pointerEvents: 'none' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
              ></iframe>
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-brown/10 group-hover:bg-transparent transition-colors duration-700">
                <MapPin className="w-8 h-8 text-khaki mb-2 group-hover:opacity-0 transition-opacity" />
                <p className="text-[10px] uppercase tracking-widest font-bold text-khaki group-hover:opacity-0 transition-opacity">{t.location}</p>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-12 border-t border-milk/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] text-milk/30 font-bold">
        <p>© 2026 Kungey Heritage Premium Club. All Rights Reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-khaki transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-khaki transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
