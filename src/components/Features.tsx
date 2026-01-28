
import { motion } from 'framer-motion';
import { ArrowRight, Ticket, Truck, Users } from 'lucide-react';
import React from 'react';

const services = [
  {
    category: "01 / Passagers",
    title: "VOTRE VOYAGE COMMENCE ICI.",
    desc: "Réservez vos tickets de car instantanément. Évitez l'attente en gare et voyagez avec l'esprit libre.",
    icon: Ticket,
    img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800"
  },
  {
    category: "02 / Commerçants",
    title: "LA FORCE DE VOTRE FRET.",
    desc: "Louez des camions pour vos marchandises. Un service express, sécurisé et tracé en temps réel.",
    icon: Truck,
    img: "https://images.unsplash.com/photo-1586339949916-3e9457bef6d3?auto=format&fit=crop&q=80&w=800"
  },
  {
    category: "03 / Transporteurs",
    title: "GÉREZ VOTRE FLOTTE.",
    desc: "Gardez le contrôle sur vos véhicules. Maximisez votre rentabilité avec notre interface propriétaire.",
    icon: Users,
    img: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=800"
  }
];

const Features: React.FC = () => {
  return (
    <div className="py-40 bg-white">
      <div className="container mx-auto px-8">
        <div className="flex flex-col lg:flex-row gap-20 mb-32 items-end">
          <h2 className="text-6xl lg:text-8xl font-black uppercase tracking-tighter leading-none">
            NOS <br /> <span className="text-brand-red">SOLUTIONS.</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-sm font-light">
            Trois profils, une seule plateforme d'excellence pour le transport ivoirien.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-brand-border">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white group overflow-hidden relative"
            >
              <div className="p-12 h-full flex flex-col min-h-[600px] relative z-10">
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-red mb-12 block">{s.category}</span>
                <h3 className="text-4xl font-black uppercase tracking-tighter mb-8 leading-tight">{s.title}</h3>
                <p className="text-gray-400 font-light mb-12 flex-1">{s.desc}</p>
                
                <div className="flex items-center gap-4 group-hover:text-brand-red transition-colors">
                  <span className="text-xs font-bold uppercase tracking-widest">En savoir plus</span>
                  <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </div>
              </div>

              {/* Background Reveal Image */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover grayscale" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
