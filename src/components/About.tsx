import { motion } from 'framer-motion';
import React from 'react';
import { IconEye, IconMapPin, IconNavigation2, IconRadio, IconRoute, IconShield } from './Icons';

const About: React.FC = () => {
  return (
    <div className="py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Visual - Tracking Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square max-w-[480px] mx-auto relative">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-navy-100" />
              {/* Middle ring */}
              <div className="absolute inset-8 rounded-full border border-orange-200/50" />
              {/* Inner ring */}
              <div className="absolute inset-16 rounded-full bg-gradient-to-br from-navy-500/5 to-orange-500/5 border border-navy-100/50" />

              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-3xl gradient-navy flex items-center justify-center shadow-xl shadow-navy-500/20">
                  <IconNavigation2 size={40} className="text-orange-400 rotate-45" />
                </div>
              </div>

              {/* Floating markers */}
              <div className="absolute top-[15%] right-[20%]">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-white shadow-lg border border-orange-100 flex items-center justify-center animate-float">
                    <IconMapPin size={18} className="text-orange-500" />
                  </div>
                  <div className="absolute inset-0 rounded-xl bg-orange-400/30 animate-pulse-ring" />
                </div>
              </div>

              <div className="absolute bottom-[20%] left-[15%]">
                <div className="relative" style={{ animationDelay: '2s' }}>
                  <div className="w-10 h-10 rounded-xl bg-white shadow-lg border border-forest-100 flex items-center justify-center animate-float" style={{ animationDelay: '2s' }}>
                    <IconRadio size={18} className="text-forest-500" />
                  </div>
                </div>
              </div>

              <div className="absolute top-[45%] right-[8%]">
                <div className="w-8 h-8 rounded-lg bg-navy-500 flex items-center justify-center animate-float shadow-md" style={{ animationDelay: '3s' }}>
                  <IconRoute size={14} className="text-white" />
                </div>
              </div>

              {/* Pulse lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 400">
                <path d="M200 200 L300 100" stroke="#EF6C00" strokeWidth="1" strokeDasharray="6,6" opacity="0.3" />
                <path d="M200 200 L100 310" stroke="#2E7D32" strokeWidth="1" strokeDasharray="6,6" opacity="0.3" />
                <path d="M200 200 L340 210" stroke="#001F3F" strokeWidth="1" strokeDasharray="6,6" opacity="0.2" />
              </svg>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-500/5 text-navy-500 text-xs font-semibold mb-6 border border-navy-100">
              <IconEye size={13} /> Technologie
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-500 tracking-tight mb-6 leading-[1.15]">
              Suivi en temps réel,
              <br />
              <span className="text-orange-500">transparence totale.</span>
            </h2>

            <p className="text-gray-500 text-lg leading-relaxed mb-10">
              La confiance ne se demande pas, elle se prouve. Suivez chaque kilomètre de votre marchandise avec une précision GPS sur tout le territoire ivoirien.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: IconMapPin, t: "Précision GPS", d: "Localisation à 5 mètres près sur tout le territoire." },
                { icon: IconShield, t: "Sécurité fret", d: "Alertes instantanées en cas d'arrêt imprévu." },
                { icon: IconRoute, t: "Suivi de trajet", d: "Visualisez le parcours complet de votre livraison." },
                { icon: IconRadio, t: "Transparence", d: "Accès total pour commerçants et propriétaires." },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-300 group">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center shrink-0 group-hover:bg-orange-100 transition-colors">
                    <item.icon size={18} className="text-orange-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-navy-500 mb-1">{item.t}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
