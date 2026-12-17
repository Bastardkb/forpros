import type { LegalDoc } from '../types'

export default {
  title: 'Politique de confidentialité',
  description: 'Comment {brand} traite vos données personnelles.',
  updated: 'Dernière mise à jour : 17 décembre 2026',
  blocks: [
    { h: 'Qui nous sommes' },
    {
      p: '{brand} est exploité par {operator}, entrepreneur individuel, Oudelandstraat 60, 3312 JS Dordrecht, Pays-Bas, inscrit à la Chambre de commerce néerlandaise (KvK) sous le numéro {kvk}. Nous sommes le responsable du traitement des données personnelles décrites ci-dessous. Pour toute question ou demande relative à la vie privée, écrivez à {email}.',
    },

    { h: 'Ce que nous collectons et pourquoi' },
    {
      p: '<strong>Demandes de devis.</strong> Lorsque vous envoyez le formulaire de devis, nous recevons votre nom, votre adresse e-mail, votre entreprise, votre numéro de téléphone, votre pays, le clavier et la quantité qui vous intéressent, vos remarques et la langue utilisée sur le site. Nous les utilisons pour répondre à votre demande et préparer une offre. Le formulaire arrive dans notre boîte de réception via un service de formulaires qui le traite pour notre compte.',
    },
    {
      p: '<strong>Commandes.</strong> Lorsque vous commandez, nous utilisons votre nom, votre adresse e-mail, vos adresses de facturation et de livraison, les informations de votre entreprise et de TVA (le cas échéant) et les détails de la commande pour livrer la commande, envoyer la facture et traiter les retours et demandes de garantie. Les paiements sont traités par notre prestataire de paiement, Stripe. Nous ne voyons ni ne conservons vos données de carte complètes.',
    },
    {
      p: '<strong>E-mails.</strong> Lorsque vous nous écrivez, nous conservons la correspondance pour vous répondre et garder une trace de ce qui a été convenu.',
    },
    {
      p: 'Nous traitons ces données parce que c’est nécessaire pour répondre à votre demande ou exécuter le contrat conclu avec vous et, pour les factures et les données de commande, parce que la loi nous oblige à les conserver.',
    },

    { h: 'Cookies et suivi' },
    {
      p: 'Nous n’utilisons pas de cookies d’analyse ni de publicité. Le site enregistre votre choix de langue, et le fait que vous avez fermé le bandeau cookies, dans le stockage local de votre navigateur afin de s’en souvenir lors de votre prochaine visite. Ces informations ne quittent jamais votre appareil.',
    },
    {
      p: 'La section des avis sur la page d’accueil charge un widget de WiserReview. Ce chargement transmet votre adresse IP et les informations de votre navigateur à WiserReview, qui peut déposer ses propres cookies et traite ces données selon sa propre politique de confidentialité. Le site est hébergé sur GitHub Pages, qui peut enregistrer votre adresse IP pour la sécurité et le fonctionnement du service.',
    },

    { h: 'Avec qui nous partageons vos données' },
    {
      p: 'Nous ne partageons vos données personnelles qu’avec les acteurs qui en ont besoin pour fournir notre service : notre prestataire de paiement, nos fournisseurs de formulaires et d’e-mail, et le transporteur qui expédie votre commande (nom, adresse et numéro de téléphone). Nous ne vendons pas vos données et ne les utilisons pas à des fins publicitaires. Certains de ces prestataires sont établis hors de l’Espace économique européen ; dans ce cas, les transferts sont encadrés par les garanties exigées par le RGPD, comme les clauses contractuelles types de l’UE.',
    },

    { h: 'Durée de conservation' },
    {
      p: 'Les demandes de devis et e-mails qui n’aboutissent pas à une commande sont supprimés dans un délai de deux ans. Les factures et données de commande sont conservées sept ans, comme l’exige le droit fiscal néerlandais.',
    },

    { h: 'Vos droits' },
    {
      p: 'Vous pouvez nous demander d’accéder à vos données personnelles, de les rectifier ou de les supprimer, d’en limiter le traitement ou de vous y opposer, ou de vous les transmettre dans un format portable. Écrivez à {email} et nous vous répondrons dans un délai d’un mois. Si vous n’êtes pas satisfait de la manière dont nous traitons vos données, vous pouvez déposer une réclamation auprès de l’autorité néerlandaise de protection des données (Autoriteit Persoonsgegevens) ou de l’autorité de votre pays, comme la CNIL en France.',
    },

    { h: 'Modifications' },
    {
      p: 'Nous pouvons mettre à jour cette politique. La date en haut de page indique sa dernière modification.',
    },
  ],
} satisfies LegalDoc
