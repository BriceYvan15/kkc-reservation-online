import { Navigation2 } from 'lucide-react';
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="py-40 bg-brand-light relative overflow-hidden">
      <div className="container mx-auto px-8">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          
          <div className="flex-1 relative">
            {/* Minimalist Map Visual */}
            <div className="w-full aspect-square border border-brand-border rounded-full flex items-center justify-center p-20 relative">
              <div className="absolute inset-0 border border-brand-red/10 rounded-full animate-pulse" />
              <div className="absolute inset-10 border border-brand-border rounded-full" />
              <div className="w-full h-full border border-brand-border rounded-full flex items-center justify-center">
                 <Navigation2 size={120} className="text-brand-red rotate-45" strokeWidth={0.5} />
              </div>
              
              {/* Floating Data Dots */}
              <div className="absolute top-1/4 right-1/4 w-3 h-3 bg-brand-red rounded-full" />
              <div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-brand-black rounded-full" />
            </div>
          </div>

          <div className="flex-1">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-red mb-8 block italic">L'Innovation KKC</span>
            <h2 className="text-6xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-12">
              TRACKING <br /> <span className="text-outline">ABSOLU.</span>
            </h2>
            <p className="text-2xl text-gray-500 font-light mb-16 leading-relaxed">
              La confiance ne se demande pas, elle se prouve. Suivez chaque kilomètre de votre marchandise ou la position de votre flotte avec une précision chirurgicale.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
              {[
                { t: "PRÉCISION GPS", d: "Localisation à 5m près sur tout le territoire." },
                { t: "SÉCURITÉ FRET", d: "Alertes instantanées en cas d'arrêt imprévu." },
                { t: "OPTIMISATION", d: "Réduction des temps de trajet par IA." },
                { t: "TRANSPARENCE", d: "Accès total pour commerçants et propriétaires." }
              ].map((item, i) => (
                <div key={i}>
                  <h4 className="font-bold text-sm uppercase tracking-widest mb-2 flex items-center gap-3">
                    <div className="w-4 h-px bg-brand-red" /> {item.t}
                  </h4>
                  <p className="text-xs text-gray-400 font-light">{item.d}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
      
      {/* Background Big Text */}
      <div className="absolute -bottom-20 -right-20 text-[20rem] font-black text-black opacity-[0.02] select-none pointer-events-none">
        TRACKING
      </div>
    </div>
  );
};

export default About;
