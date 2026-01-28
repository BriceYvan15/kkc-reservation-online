
import { motion } from 'framer-motion';
import { ArrowDownRight, MapPin, ShieldCheck } from 'lucide-react';
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex flex-col justify-center pt-36 lg:pt-52">
      <div className="container mx-auto px-8 relative z-10">
        <div className="max-w-[90rem]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className="w-12 h-[2px] bg-brand-red"></span>
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-red">Simplicité & Transparence</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tighter uppercase mb-10 max-w-5xl mx-auto text-center">
              Réserver un camion <br />
              <span className="text-brand-red italic font-light">et le suivre en temps réel.</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 1 }}
            className="max-w-4xl mx-auto text-center"
          >
            <p className="text-xl sm:text-2xl lg:text-3xl font-light text-gray-500 leading-snug mb-10">
              Commerçants et propriétaires de camions suivent chaque réservation <span className="text-brand-black font-medium italic">en temps réel</span> : statut, progression et livraison. Et pour vos déplacements, réservez aussi vos billets de car, dans la même application.
            </p>

            <div className="flex flex-wrap justify-center gap-10 mb-12">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center text-brand-red">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-brand-black">Sécurisation Totale</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center text-brand-red">
                  <MapPin size={20} />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-brand-black">Suivi en Direct</span>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col items-center gap-6"
            >
              <a
                href="#services"
                className="w-32 h-32 sm:w-36 sm:h-36 rounded-full border-2 border-brand-border flex flex-col items-center justify-center hover:bg-brand-red hover:border-brand-red hover:text-white transition-all duration-700 group relative overflow-hidden shadow-2xl"
              >
                <ArrowDownRight size={40} className="group-hover:rotate-45 transition-transform duration-500 z-10" />
                <div className="absolute inset-0 bg-brand-black translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </a>
              <span className="text-[11px] font-black uppercase tracking-[0.4em] text-brand-black text-center">COMMENCER L'EXPÉRIENCE</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Visuel de Fond Intégré */}
      <div className="mt-24 lg:mt-32 w-full h-[50vh] overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-1000 cursor-crosshair group">
        <motion.div 
          initial={{ scale: 1.1, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="w-full h-full"
        >
          <img 
            src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=2000" 
            alt="Logistic Flow" 
            className="w-full h-full object-cover brightness-[0.8] group-hover:brightness-100 transition-all duration-700"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/30" />
      </div>
    </div>
  );
};

export default Hero;
