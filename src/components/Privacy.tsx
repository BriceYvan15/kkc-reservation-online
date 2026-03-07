import React from 'react';
import { IconShield } from './Icons';

const Privacy: React.FC = () => {
  const sections = [
    { title: "Données collectées", content: "Nous pouvons collecter des informations d'identification (nom, numéro de téléphone, email), des informations de réservation (trajets, billets de car, réservations de camions), des informations de livraison (adresses, détails de marchandise) et des données techniques (type d'appareil, journaux d'erreur)." },
    { title: "Géolocalisation & tracking", content: "Le tracking est au cœur de notre service camion. Selon votre rôle (client, chauffeur, propriétaire), l'application peut utiliser la localisation pour afficher le suivi en temps réel, sécuriser les livraisons et améliorer la transparence des opérations. Vous pouvez gérer les autorisations de localisation dans les paramètres de votre téléphone." },
    { title: "Utilisation des données", content: "Vos données servent à fournir le service (réservations, confirmations, suivi), assurer la sécurité, répondre au support, envoyer des notifications liées aux réservations et améliorer l'expérience utilisateur." },
    { title: "Partage des données", content: "Vos informations peuvent être partagées uniquement avec les parties nécessaires au bon fonctionnement du service (transporteurs, chauffeurs, propriétaires de flotte, prestataires techniques et d'hébergement), dans la limite de ce qui est requis." },
    { title: "Conservation & sécurité", content: "Nous conservons les données le temps nécessaire à la fourniture du service, au respect d'obligations légales et à la gestion des litiges. Nous mettons en place des mesures techniques et organisationnelles pour protéger vos informations." },
    { title: "Vos droits", content: "Vous pouvez demander l'accès, la rectification ou la suppression de vos données, et poser toute question relative à la confidentialité." },
    { title: "Mises à jour", content: "Cette politique peut évoluer. Nous vous informerons des changements majeurs via l'application ou le site." },
  ];

  return (
    <div className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-500/5 text-navy-500 text-xs font-semibold mb-6 border border-navy-100">
            <IconShield size={13} /> Confidentialité
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-500 tracking-tight mb-5">
            Politique de confidentialité
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed mb-12">
            Cette politique explique comment KKC Réservation collecte, utilise et protège vos données lorsque vous utilisez notre application et notre site.
          </p>

          <div className="space-y-8">
            {sections.map((s, i) => (
              <div key={i} className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                <h3 className="font-display font-bold text-navy-500 text-base mb-3">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.content}</p>
              </div>
            ))}

            <div className="p-6 rounded-2xl bg-orange-50 border border-orange-100">
              <p className="text-sm text-gray-600">
                Pour toute question : <a className="font-semibold text-orange-600 hover:underline" href="mailto:kkcreservation@gmail.com">kkcreservation@gmail.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
