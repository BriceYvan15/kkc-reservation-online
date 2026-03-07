import { motion } from 'framer-motion';
import React from 'react';
import { IconCheck, IconDownload, IconFingerprint, IconScanLine, IconServer, IconSmartphone } from './Icons';

const DownloadSection: React.FC = () => {
  return (
    <div className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-orange-500/8 blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-forest-500/5 blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-xs font-semibold mb-6 border border-white/10">
              <IconSmartphone size={13} /> Application mobile
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6 leading-[1.15]">
              Téléchargez
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-orange-300 bg-clip-text text-transparent">l'application.</span>
            </h2>

            <p className="text-white/50 text-lg leading-relaxed mb-10 max-w-lg">
              Installez KKC Réservation sur votre smartphone Android en quelques étapes simples. Bientôt disponible sur les stores officiels.
            </p>

            {/* Steps */}
            <div className="space-y-5 mb-10">
              {[
                { num: "1", title: "Téléchargez le fichier APK", desc: "Cliquez sur le bouton ci-dessous pour obtenir l'application." },
                { num: "2", title: "Autorisez l'installation", desc: "Activez 'Sources inconnues' dans les paramètres de votre téléphone." },
                { num: "3", title: "Lancez et connectez-vous", desc: "Créez votre compte et commencez à utiliser KKC." },
              ].map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-orange-500/15 flex items-center justify-center shrink-0 text-orange-400 font-display font-bold text-sm border border-orange-500/20 group-hover:bg-orange-500/25 transition-colors">
                    {step.num}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm mb-0.5">{step.title}</h4>
                    <p className="text-white/40 text-sm">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Download Button */}
            <a
              href="/kkc Réservation.apk"
              download
              className="inline-flex items-center gap-3 gradient-orange text-white px-8 py-4 rounded-2xl text-base font-semibold hover:shadow-xl hover:shadow-orange-500/30 transition-all duration-300 hover:-translate-y-1 group"
            >
              <IconDownload size={20} className="group-hover:-translate-y-0.5 transition-transform" />
              Télécharger l'APK
              <span className="text-white/60 text-sm ml-1">(85,2 Mo)</span>
            </a>
          </motion.div>

          {/* Right - Security Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 lg:p-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-forest-500/15 flex items-center justify-center border border-forest-500/20">
                  <IconFingerprint size={22} className="text-forest-400" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-lg">Sécurité certifiée</h3>
                  <p className="text-white/40 text-sm">Application vérifiée et sûre</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {[
                  { icon: IconScanLine, text: "Scanné contre les malwares", color: "text-forest-400" },
                  { icon: IconServer, text: "Données hébergées en Côte d'Ivoire", color: "text-forest-400" },
                  { icon: IconCheck, text: "Chiffrement des données sensibles", color: "text-forest-400" },
                  { icon: IconCheck, text: "Mises à jour régulières", color: "text-forest-400" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                    <item.icon size={16} className={item.color} />
                    <span className="text-white/70 text-sm">{item.text}</span>
                  </div>
                ))}
              </div>

              {/* Version info */}
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                <div>
                  <p className="text-white/40 text-[11px] font-medium uppercase tracking-wider">Version actuelle</p>
                  <p className="text-white font-display font-bold text-lg">v1.0</p>
                </div>
                <div className="text-right">
                  <p className="text-white/40 text-[11px] font-medium uppercase tracking-wider">Plateforme</p>
                  <p className="text-white font-semibold text-sm">Android</p>
                </div>
                <div className="text-right">
                  <p className="text-white/40 text-[11px] font-medium uppercase tracking-wider">Taille</p>
                  <p className="text-white font-semibold text-sm">85,2 Mo</p>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-5 -right-5 bg-forest-500 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg shadow-forest-500/30 hidden md:flex items-center gap-1.5">
              <IconCheck size={14} /> Vérifié
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DownloadSection;
