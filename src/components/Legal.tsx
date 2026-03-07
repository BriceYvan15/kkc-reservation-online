import React from 'react';
import { IconScale } from './Icons';

const Legal: React.FC = () => {
  const sections = [
    {
      title: "Éditeur",
      content: (
        <div className="space-y-1.5">
          <p>KKC Réservation</p>
          <p>Localisation : Bouaké, Côte d'Ivoire</p>
          <p>Téléphone : <a className="font-semibold text-orange-600 hover:underline" href="tel:0779019626">07 79 01 96 26</a></p>
          <p>Email : <a className="font-semibold text-orange-600 hover:underline" href="mailto:kkcreservation@gmail.com">kkcreservation@gmail.com</a></p>
        </div>
      ),
    },
    { title: "Hébergement", content: "Le site est hébergé par Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis." },
    { title: "Propriété intellectuelle", content: "Les contenus, marques, logos et éléments graphiques présents sur ce site sont protégés. Toute reproduction non autorisée est interdite." },
    { title: "Responsabilité", content: "KKC Réservation s'efforce d'assurer l'exactitude des informations publiées, sans garantir l'absence d'erreurs. L'utilisation du site et de l'application se fait sous la responsabilité de l'utilisateur." },
    { title: "Droit applicable", content: "Les présentes mentions légales sont régies par le droit en vigueur en Côte d'Ivoire." },
  ];

  return (
    <div className="py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-500/5 text-navy-500 text-xs font-semibold mb-6 border border-navy-100">
            <IconScale size={13} /> Légal
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-500 tracking-tight mb-12">
            Mentions légales
          </h1>

          <div className="space-y-6">
            {sections.map((s, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white border border-gray-100">
                <h3 className="font-display font-bold text-navy-500 text-base mb-3">{s.title}</h3>
                <div className="text-gray-500 text-sm leading-relaxed">
                  {typeof s.content === 'string' ? <p>{s.content}</p> : s.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Legal;
