
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Services', href: '/#services' },
    { name: 'Technologie', href: '/#tracking' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6 lg:p-10 pointer-events-none">
      <div className="container mx-auto flex items-center justify-between pointer-events-auto">
        
        {/* Capsule Logo Détachée */}
        <motion.a 
          href="/" 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 bg-white/95 backdrop-blur-2xl border border-brand-border px-6 py-3 rounded-full shadow-lg hover:border-brand-red transition-all group"
        >
          <div className="w-6 h-6 bg-brand-red rounded-sm group-hover:rotate-45 transition-transform duration-500" />
          <span className="text-sm font-black tracking-tighter uppercase">KKC</span>
        </motion.a>

        {/* Dock de Navigation Central */}
        <nav className={`hidden lg:flex items-center gap-2 p-1.5 rounded-full border transition-all duration-700 ${isScrolled ? 'bg-brand-black/95 backdrop-blur-2xl border-white/10 shadow-2xl translate-y-2' : 'bg-white/90 backdrop-blur-xl border-brand-border shadow-md'}`}>
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              className={`px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-all hover:bg-brand-red hover:text-white ${isScrolled ? 'text-white' : 'text-brand-black'}`}
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Capsule Action Droite */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          <a href="/#telechargement" className="hidden sm:flex bg-brand-red text-white px-8 py-3.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-brand-black transition-all items-center gap-2 shadow-xl shadow-brand-red/20 border border-transparent hover:border-white/10">
            INSTALLER <ArrowUpRight size={14} />
          </a>
          
          <button 
            className="lg:hidden w-12 h-12 bg-white border border-brand-border rounded-full flex items-center justify-center shadow-lg"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </motion.div>
      </div>

      {/* Overlay Menu Mobile Premium */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -10 }}
            className="fixed inset-4 top-24 bottom-auto bg-brand-black/95 backdrop-blur-3xl rounded-[2.5rem] p-12 lg:hidden flex flex-col gap-10 shadow-2xl pointer-events-auto border border-white/5"
          >
            <div className="flex flex-col gap-6">
              {navItems.map((item, i) => (
                <motion.a 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={item.name} 
                  href={item.href} 
                  onClick={() => setIsOpen(false)} 
                  className="text-5xl font-black uppercase text-white tracking-tighter hover:text-brand-red transition-colors"
                >
                  {item.name}
                </motion.a>
              ))}
            </div>
            <div className="mt-auto">
              <a href="/#telechargement" onClick={() => setIsOpen(false)} className="bg-brand-red text-white text-center py-7 rounded-3xl font-black uppercase tracking-widest block text-lg shadow-2xl shadow-brand-red/20">
                TÉLÉCHARGER L'APK
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
