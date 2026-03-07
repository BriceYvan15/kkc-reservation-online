import React from 'react';
import { KKCLogo } from './Header';
import { IconMail, IconMapPin, IconPhone } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-500 text-white pt-16 pb-8">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <KKCLogo size={30} />
              <div>
                <span className="font-display font-bold text-base text-white">KKC</span>
                <span className="font-display font-bold text-base text-orange-400 ml-1">Réservation</span>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Propulser le commerce ivoirien par l'innovation logistique. Une vision moderne pour un pays en mouvement.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h5 className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-5">Navigation</h5>
            <ul className="space-y-3">
              {[
                { name: "Accueil", href: "/#accueil" },
                { name: "Services", href: "/#services" },
                { name: "Suivi", href: "/#tracking" },
                { name: "Télécharger", href: "/#telechargement" },
                { name: "Contact", href: "/#contact" },
              ].map(link => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/60 text-sm hover:text-orange-400 transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h5 className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-5">Légal</h5>
            <ul className="space-y-3">
              <li><a href="/confidentialite" className="text-white/60 text-sm hover:text-orange-400 transition-colors">Politique de confidentialité</a></li>
              <li><a href="/mentions-legales" className="text-white/60 text-sm hover:text-orange-400 transition-colors">Mentions légales</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-5">Contact</h5>
            <ul className="space-y-3">
              <li className="flex items-center gap-2.5">
                <IconMapPin size={14} className="text-orange-400 shrink-0" />
                <span className="text-white/60 text-sm">Bouaké, Côte d'Ivoire</span>
              </li>
              <li>
                <a href="tel:0779019626" className="flex items-center gap-2.5 text-white/60 text-sm hover:text-orange-400 transition-colors">
                  <IconPhone size={14} className="text-orange-400 shrink-0" />
                  07 79 01 96 26
                </a>
              </li>
              <li>
                <a href="mailto:kkcreservation@gmail.com" className="flex items-center gap-2.5 text-white/60 text-sm hover:text-orange-400 transition-colors">
                  <IconMail size={14} className="text-orange-400 shrink-0" />
                  kkcreservation@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 gap-4">
          <p className="text-white/30 text-xs">© 2026 KKC Réservation — Tous droits réservés</p>
          <div className="flex gap-6 text-white/30 text-xs">
            <a href="/confidentialite" className="hover:text-orange-400 transition-colors">Confidentialité</a>
            <a href="/mentions-legales" className="hover:text-orange-400 transition-colors">Mentions légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
