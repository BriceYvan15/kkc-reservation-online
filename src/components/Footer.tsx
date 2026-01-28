
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-24 border-t border-brand-border">
      <div className="container mx-auto px-8">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-20 mb-32">
          
          <div className="max-w-sm">
            <span className="text-4xl font-black uppercase tracking-tighter mb-8 block">
              KKC <span className="text-brand-red">RÉSERVATION</span>
            </span>
            <p className="text-gray-400 font-light leading-relaxed">
              Propulser le commerce ivoirien par l'innovation logistique. Une vision moderne pour un pays en mouvement.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-24">
            <div>
              <h5 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-8">Navigation</h5>
              <ul className="space-y-4 font-bold text-sm uppercase">
                <li><a href="/#accueil" className="hover:text-brand-red">Accueil</a></li>
                <li><a href="/#services" className="hover:text-brand-red">Services</a></li>
                <li><a href="/#telechargement" className="hover:text-brand-red">Application</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-8">Contact</h5>
              <ul className="space-y-4 font-bold text-sm uppercase">
                <li><a href="#" className="hover:text-brand-red">Bouaké, CI</a></li>
                <li><a href="tel:0779019626" className="hover:text-brand-red">0779019626</a></li>
                <li><a href="mailto:kkcreservation@gmail.com" className="hover:text-brand-red">kkcreservation@gmail.com</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-brand-border gap-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 italic">© 2026 KKC RES — TOUS DROITS RÉSERVÉS</p>
          <div className="flex gap-12 text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 italic">
            <a href="/confidentialite" className="hover:text-brand-red transition-colors">CONFIDENTIALITÉ</a>
            <a href="/mentions-legales" className="hover:text-brand-red transition-colors">MENTIONS LÉGALES</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
