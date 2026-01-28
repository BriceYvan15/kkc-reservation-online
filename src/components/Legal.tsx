import React from 'react';

const Legal: React.FC = () => {
  return (
    <div className="py-40 bg-brand-light">
      <div className="container mx-auto px-8">
        <div className="max-w-4xl">
          <h2 className="text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-12">
            MENTIONS LÉGALES
          </h2>

          <div className="space-y-12">
            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.3em] mb-4">Éditeur</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                KKC Réservation
              </p>
              <p className="text-gray-500 font-light leading-relaxed">
                Localisation: Bouaké, Côte d'Ivoire
              </p>
              <p className="text-gray-500 font-light leading-relaxed">
                Téléphone: <a className="font-bold hover:text-brand-red" href="tel:0779019626">0779019626</a>
              </p>
              <p className="text-gray-500 font-light leading-relaxed">
                Email: <a className="font-bold hover:text-brand-red" href="mailto:kkcreservation@gmail.com">kkcreservation@gmail.com</a>
              </p>
            </div>

            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.3em] mb-4">Hébergement</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                Hébergeur à compléter selon votre fournisseur (Netlify, Vercel, serveur privé, etc.).
              </p>
            </div>

            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.3em] mb-4">Propriété intellectuelle</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                Les contenus, marques, logos et éléments graphiques présents sur ce site sont protégés. Toute reproduction non autorisée est interdite.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.3em] mb-4">Responsabilité</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                KKC Réservation s'efforce d'assurer l'exactitude des informations publiées, sans garantir l'absence d'erreurs. L'utilisation du site et de l'application se fait sous la responsabilité de l'utilisateur.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.3em] mb-4">Droit applicable</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                Les présentes mentions légales sont régies par le droit en vigueur en Côte d'Ivoire.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Legal;
