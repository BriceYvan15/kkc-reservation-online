import { Check, Download } from 'lucide-react';
import React from 'react';

const DownloadSection: React.FC = () => {
  return (
    <div className="py-40 bg-white">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          
          <div>
            <h2 className="text-6xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-12">
              L'APP <br /> <span className="text-brand-red italic">DIRECTE.</span>
            </h2>
            <p className="text-2xl text-gray-500 font-light mb-16 max-w-lg">
              Une solution robuste dans votre poche. Téléchargez l'APK et rejoignez la révolution du transport maintenant.
            </p>
            
            <div className="space-y-12">
              {[
                { s: "1", t: "OBTENIR LE FICHIER", d: "Téléchargez l'APK officiel de KKC Réservation." },
                { s: "2", t: "AUTORISER", d: "Activez les sources inconnues dans vos paramètres." },
                { s: "3", t: "DÉPLOYER", d: "Connectez-vous et commencez vos opérations." }
              ].map((step, i) => (
                <div key={i} className="flex gap-8 group">
                  <span className="text-4xl font-black text-brand-border group-hover:text-brand-red transition-colors">{step.s}</span>
                  <div>
                    <h4 className="font-bold text-sm uppercase tracking-widest mb-1">{step.t}</h4>
                    <p className="text-sm text-gray-400 font-light">{step.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
             <div className="bg-brand-black p-16 lg:p-24 rounded-sm shadow-2xl relative overflow-hidden">
                <div className="relative z-10 text-white">
                   <h3 className="text-3xl font-black uppercase mb-8 italic">Certifié Sûr</h3>
                   <div className="space-y-6 mb-12">
                      <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest opacity-60">
                         <Check size={16} className="text-brand-red" /> Scanné contre Malware
                      </div>
                      <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest opacity-60">
                         <Check size={16} className="text-brand-red" /> Cryptage End-to-End
                      </div>
                      <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest opacity-60">
                         <Check size={16} className="text-brand-red" /> Données Hébergées en CI
                      </div>
                   </div>
                   
                   <a 
                    href="/kkc-reservation.apk" 
                    download 
                    className="group bg-brand-red w-full py-8 flex items-center justify-center gap-4 hover:bg-white hover:text-brand-black transition-all duration-500"
                   >
                    <Download className="group-hover:-translate-y-1 transition-transform" />
                    <span className="font-black uppercase tracking-widest">TÉLÉCHARGER APK (86,5 Mo)</span>
                   </a>
                </div>
                
                {/* Decorative Pattern */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/10 blur-[100px] rounded-full" />
             </div>
             
             {/* Floating text */}
             <div className="absolute -top-10 -right-10 bg-white border border-brand-border p-8 rounded-sm shadow-xl hidden md:block">
                <p className="text-xs font-bold uppercase tracking-widest mb-1">Version 1.0</p>
                <p className="text-2xl font-black">KKC_v1.apk</p>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DownloadSection;
