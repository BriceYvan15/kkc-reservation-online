import React from 'react';

const Privacy: React.FC = () => {
  return (
    <div className="py-40 bg-white">
      <div className="container mx-auto px-8">
        <div className="max-w-4xl">
          <h2 className="text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-12">
            CONFIDENTIALITÉ
          </h2>

          <p className="text-xl text-gray-500 font-light leading-relaxed mb-12">
            Cette politique de confidentialité explique comment KKC Réservation collecte, utilise et protège vos données lorsque vous utilisez notre application et notre site.
          </p>

          <div className="space-y-12">
            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.3em] mb-4">Données collectées</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                Nous pouvons collecter des informations d'identification (nom, numéro de téléphone, email), des informations de réservation (trajets, billets de car, réservations de camions), des informations de livraison (adresses, détails de marchandise) et des données techniques (type d'appareil, journaux d'erreur).
              </p>
            </div>

            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.3em] mb-4">Géolocalisation & tracking</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                Le tracking est au cœur de notre service camion. Selon votre rôle (client, chauffeur, propriétaire), l'application peut utiliser la localisation pour afficher le suivi en temps réel, sécuriser les livraisons et améliorer la transparence des opérations. Vous pouvez gérer les autorisations de localisation dans les paramètres de votre téléphone.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.3em] mb-4">Utilisation des données</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                Vos données servent à fournir le service (réservations, confirmations, suivi), assurer la sécurité, répondre au support, envoyer des notifications liées aux réservations et améliorer l'expérience utilisateur.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.3em] mb-4">Partage des données</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                Vos informations peuvent être partagées uniquement avec les parties nécessaires au bon fonctionnement du service (transporteurs, chauffeurs, propriétaires de flotte, prestataires techniques et d'hébergement), dans la limite de ce qui est requis.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.3em] mb-4">Conservation & sécurité</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                Nous conservons les données le temps nécessaire à la fourniture du service, au respect d'obligations légales et à la gestion des litiges. Nous mettons en place des mesures techniques et organisationnelles pour protéger vos informations.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.3em] mb-4">Vos droits</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                Vous pouvez demander l'accès, la rectification ou la suppression de vos données, et poser toute question relative à la confidentialité.
              </p>
              <p className="text-gray-500 font-light leading-relaxed mt-4">
                Contact: <a className="font-bold hover:text-brand-red" href="mailto:kkcreservation@gmail.com">kkcreservation@gmail.com</a>
              </p>
            </div>

            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.3em] mb-4">Mises à jour</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                Cette politique peut évoluer. Nous vous informerons des changements majeurs via l'application ou le site.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
