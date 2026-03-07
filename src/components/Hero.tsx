import { motion } from 'framer-motion';
import React from 'react';
import { IconArrowDown, IconDownload, IconMapPin, IconShield, IconTruck } from './Icons';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen gradient-hero overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] rounded-full bg-orange-500/10 blur-[120px]" />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-forest-500/8 blur-[100px]" />
        <div className="absolute top-20 left-1/4 w-[300px] h-[300px] rounded-full bg-orange-500/5 blur-[80px]" />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10 pt-32 lg:pt-40 pb-20">
        <div className="max-w-6xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-forest-400 animate-pulse" />
              <span className="text-xs font-medium text-white/80">Disponible en Côte d'Ivoire</span>
            </div>
          </motion.div>

          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-center mb-8"
          >
            <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
              Le transport ivoirien,
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-orange-300 bg-clip-text text-transparent">simplifié et connecté.</span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed font-light"
          >
            Réservez un camion pour vos marchandises, achetez vos billets de car — et suivez tout en temps réel, depuis une seule application.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
          >
            <a
              href="#telechargement"
              className="inline-flex items-center gap-2.5 gradient-orange text-white px-8 py-4 rounded-2xl text-base font-semibold hover:shadow-xl hover:shadow-orange-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              <IconDownload size={18} />
              Télécharger l'application
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2.5 bg-white/10 text-white px-8 py-4 rounded-2xl text-base font-medium border border-white/10 hover:bg-white/15 transition-all duration-300 backdrop-blur-sm"
            >
              Découvrir nos services
            </a>
          </motion.div>

          {/* Feature Chips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-16"
          >
            {[
              { icon: IconTruck, label: "Location de camions", desc: "Fret sécurisé et suivi" },
              { icon: IconMapPin, label: "Suivi en temps réel", desc: "GPS haute précision" },
              { icon: IconShield, label: "Paiements sécurisés", desc: "Transactions protégées" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/8 backdrop-blur-sm">
                <div className="w-10 h-10 rounded-xl bg-orange-500/15 flex items-center justify-center shrink-0">
                  <item.icon size={18} className="text-orange-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{item.label}</p>
                  <p className="text-xs text-white/40">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.75 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Phone frame */}
              <div className="w-[260px] sm:w-[280px] h-[520px] sm:h-[560px] rounded-[40px] bg-gradient-to-b from-gray-800 to-gray-900 p-2 shadow-2xl shadow-black/40 animate-float">
                <div className="w-full h-full rounded-[34px] overflow-hidden relative">
                  {/* Notch */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-10" />
                  {/* Real app screenshot */}
                  <img
                    src="/app-screenshot.jpg"
                    alt="KKC Réservation - Capture d'écran"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              {/* Glow */}
              <div className="absolute -inset-10 bg-orange-500/10 rounded-full blur-[60px] -z-10" />
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="flex justify-center mt-12"
          >
            <a href="#services" className="flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition-colors">
              <span className="text-[11px] font-medium tracking-wider uppercase">Explorer</span>
              <IconArrowDown size={16} className="animate-bounce" />
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
