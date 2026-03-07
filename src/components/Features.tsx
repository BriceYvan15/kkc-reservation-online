import { motion } from 'framer-motion';
import React from 'react';
import { IconArrowRight, IconPackage, IconTicket, IconTruck, IconUsers } from './Icons';

const services = [
  {
    num: "01",
    category: "Passagers",
    title: "Billets de car en un clic",
    desc: "Réservez vos tickets de bus instantanément. Choisissez votre compagnie, votre siège, et voyagez l'esprit tranquille — sans faire la queue en gare.",
    icon: IconTicket,
    color: "from-blue-500 to-blue-600",
    colorLight: "bg-blue-50 text-blue-600 border-blue-100",
    features: ["Réservation instantanée", "Choix de compagnie", "E-ticket mobile"],
  },
  {
    num: "02",
    category: "Commerçants",
    title: "Location de camions pour votre fret",
    desc: "Transportez vos marchandises partout en Côte d'Ivoire. Réservez un camion adapté, suivez votre cargaison en temps réel et payez en toute sécurité.",
    icon: IconTruck,
    color: "from-orange-500 to-orange-600",
    colorLight: "bg-orange-50 text-orange-600 border-orange-100",
    features: ["Suivi GPS en direct", "Paiement sécurisé", "Acompte + solde"],
  },
  {
    num: "03",
    category: "Transporteurs",
    title: "Gérez votre flotte facilement",
    desc: "Propriétaires de camions : recevez des demandes de transport, gérez vos chauffeurs et maximisez la rentabilité de vos véhicules depuis votre smartphone.",
    icon: IconUsers,
    color: "from-forest-500 to-forest-600",
    colorLight: "bg-forest-50 text-forest-600 border-forest-100",
    features: ["Tableau de bord", "Gestion chauffeurs", "Historique revenus"],
  },
];

const Features: React.FC = () => {
  return (
    <div className="py-24 lg:py-32 bg-white relative">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 text-orange-600 text-xs font-semibold mb-6 border border-orange-100">
              <IconPackage size={13} /> Nos services
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-500 tracking-tight mb-5">
              Une plateforme, <span className="text-orange-500">trois solutions</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed">
              Que vous soyez passager, commerçant ou transporteur, KKC Réservation s'adapte à vos besoins.
            </p>
          </motion.div>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group bg-white rounded-3xl border border-gray-100 p-8 lg:p-10 card-hover relative overflow-hidden"
            >
              {/* Number watermark */}
              <span className="absolute top-6 right-8 font-display text-8xl font-bold text-gray-50 select-none pointer-events-none group-hover:text-orange-50 transition-colors">{s.num}</span>

              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-7 shadow-lg shadow-orange-500/10`}>
                  <s.icon size={24} className="text-white" />
                </div>

                {/* Category badge */}
                <span className={`inline-flex px-3 py-1 rounded-lg text-[11px] font-semibold border mb-5 ${s.colorLight}`}>
                  {s.category}
                </span>

                {/* Title */}
                <h3 className="font-display text-xl font-bold text-navy-500 mb-4 leading-snug">{s.title}</h3>

                {/* Description */}
                <p className="text-gray-500 text-sm leading-relaxed mb-7">{s.desc}</p>

                {/* Feature list */}
                <div className="space-y-2.5 mb-8">
                  {s.features.map((f, fi) => (
                    <div key={fi} className="flex items-center gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                      <span className="text-sm text-gray-600">{f}</span>
                    </div>
                  ))}
                </div>

                {/* Link */}
                <a href="#telechargement" className="inline-flex items-center gap-2 text-sm font-semibold text-orange-500 group-hover:text-orange-600 transition-colors">
                  Commencer
                  <IconArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
