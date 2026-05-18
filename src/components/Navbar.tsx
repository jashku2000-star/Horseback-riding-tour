import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram, Phone } from 'lucide-react';
import { Language, Translation } from '../translations';
import LanguageToggle from './LanguageToggle';

interface NavbarProps {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  t: Translation['nav'];
}

export default function Navbar({ currentLang, onLangChange, t }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: t.home, href: '#' },
    { label: t.about, href: '#about' },
    { label: t.tours, href: '#tours' },
    { label: t.gallery, href: '#gallery' },
    { label: t.booking, href: '#booking' },
    { label: t.contacts, href: '#contacts' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glass-nav py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 border border-khaki flex items-center justify-center rounded-full">
            <span className="font-serif text-xl font-bold italic text-khaki">K</span>
          </div>
          <span className={`font-serif text-2xl tracking-tighter transition-colors duration-300 ${scrolled ? 'text-brown' : 'text-white'}`}>
            Kungey Heritage
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10">
          <div className="flex gap-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${
                  scrolled ? 'text-brown/70 hover:text-khaki' : 'text-white/70 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="h-6 w-px bg-current opacity-20"></div>
          <LanguageToggle current={currentLang} onChange={onLangChange} />
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-current"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className={scrolled ? 'text-brown' : 'text-white'} /> : <Menu className={scrolled ? 'text-brown' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8 p-10"
          >
            <button className="absolute top-8 right-8" onClick={() => setMobileMenuOpen(false)}>
              <X className="w-8 h-8 text-brown" />
            </button>
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-4xl font-serif text-brown hover:text-khaki transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="w-24 h-px bg-brown/10 my-4"></div>
            <LanguageToggle current={currentLang} onChange={onLangChange} />
            <div className="flex gap-6 mt-8">
              <Instagram className="w-6 h-6 text-brown/50" />
              <Phone className="w-6 h-6 text-brown/50" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
