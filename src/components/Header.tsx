import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect, useState } from 'react';
import { IconDownload, IconMenu, IconX } from './Icons';

const KKCLogo: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="1024" height="1024" rx="200" fill="#001F3F"/>
    <path d="M780 300 A350 350 0 1 0 780 724" fill="none" stroke="#E65100" strokeWidth="120" strokeLinecap="round"/>
    <path d="M380 320 V704 M380 512 L650 320 M380 512 L650 704" fill="none" stroke="#ffffff" strokeWidth="100" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="780" cy="512" r="50" fill="#2E7D32"/>
  </svg>
);

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Services', href: '/#services' },
    { name: 'Suivi', href: '/#tracking' },
    { name: 'Télécharger', href: '/#telechargement' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className={`transition-all duration-500 ${isScrolled ? 'py-3' : 'py-5'}`}>
        <div className="container mx-auto px-6 lg:px-8">
          <div className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 ${isScrolled ? 'glass float-shadow' : ''}`}>

            {/* Logo */}
            <motion.a
              href="/"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex items-center gap-3 group px-3 py-2 rounded-xl transition-all duration-500 ${isScrolled ? '' : 'bg-white/95 shadow-lg shadow-black/10 backdrop-blur-sm'}`}
            >
              <KKCLogo size={34} />
              <div className="hidden sm:block">
                <span className="font-display font-bold text-base text-navy-500 tracking-tight">KKC</span>
                <span className="font-display font-bold text-base text-orange-500 tracking-tight ml-1">Réservation</span>
              </div>
            </motion.a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`px-5 py-2 rounded-xl text-[13px] font-medium transition-all ${isScrolled ? 'text-navy-500 hover:bg-navy-500/5 hover:text-orange-600' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}
                >
                  {item.name}
                </a>
              ))}
            </nav>

            {/* CTA + Mobile Toggle */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <a
                href="/#telechargement"
                className="hidden sm:inline-flex items-center gap-2 gradient-orange text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300 hover:-translate-y-0.5"
              >
                <IconDownload size={15} />
                Installer
              </a>

              <button
                className="lg:hidden w-11 h-11 rounded-xl border border-navy-100 bg-white flex items-center justify-center text-navy-500 hover:border-orange-300 transition-colors"
                onClick={() => setIsOpen(!isOpen)}
              >
                {isOpen ? <IconX size={20} /> : <IconMenu size={20} />}
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-24 glass-dark rounded-2xl p-8 lg:hidden flex flex-col gap-2 shadow-2xl"
          >
            {navItems.map((item, i) => (
              <motion.a
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-white text-lg font-semibold py-3 px-4 rounded-xl hover:bg-white/10 transition-colors"
              >
                {item.name}
              </motion.a>
            ))}
            <div className="pt-4 mt-2 border-t border-white/10">
              <a
                href="/#telechargement"
                onClick={() => setIsOpen(false)}
                className="gradient-orange text-white text-center py-4 rounded-xl font-semibold block text-base"
              >
                Télécharger l'application
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export { KKCLogo };
export default Header;
