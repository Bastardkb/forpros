import type { LegalDoc } from '../types'

export default {
  title: 'Politique de retour',
  description: 'Comment retourner un clavier {brand}, et comment fonctionnent les réparations sous garantie.',
  updated: 'Dernière mise à jour : 17 décembre 2026',
  blocks: [
    { h: 'Retour sous 30 jours' },
    {
      p: 'Vous pouvez retourner un clavier dans les 30 jours suivant sa réception, sans avoir à vous justifier. C’est plus que le délai de rétractation de 14 jours que le droit européen accorde aux consommateurs, et cela vaut aussi pour les commandes d’entreprises.',
    },

    { h: 'Comment retourner' },
    {
      steps: [
        'Écrivez à {email} dans les 30 jours suivant la livraison en indiquant votre numéro de commande. Nous vous répondons avec l’adresse de retour et les instructions.',
        'Emballez le clavier avec tout ce qui était fourni (câble, supports d’inclinaison, capuchons et éventuels accessoires), si possible dans son emballage d’origine.',
        'Envoyez-le par un service avec suivi. Les frais de retour sont à votre charge.',
      ],
    },

    { h: 'État du produit' },
    {
      p: 'Vous pouvez essayer le clavier comme vous le feriez en magasin. S’il revient endommagé, modifié ou incomplet, nous pouvons déduire la perte de valeur du remboursement.',
    },

    { h: 'Remboursement' },
    {
      p: 'Nous remboursons le prix payé, frais de livraison standard initiaux compris, dans les 14 jours suivant la réception du retour, avec le moyen de paiement utilisé pour la commande.',
    },

    { h: 'Exceptions' },
    {
      p: 'Les claviers fabriqués selon vos propres spécifications, par exemple avec des switches personnalisés ou d’autres options hors de notre gamme standard, ne peuvent pas être retournés. Nous vous le signalons avant la commande si c’est le cas.',
    },

    { h: 'Défauts et garantie' },
    {
      p: 'Si un article arrive endommagé ou ne correspond pas, écrivez-nous dans les 5 jours ouvrables suivant la livraison avec une photo. Les défauts découverts plus tard sont couverts par notre garantie de 3 ans sur les pièces et les réparations : écrivez-nous, nous réparons ou remplaçons le clavier et prenons en charge l’expédition. L’usure normale, les dommages dus à une mauvaise utilisation et les modifications faites sans notre accord ne sont pas couverts.',
    },
    {
      p: 'Tous les détails figurent dans nos <a class="link" href="/terms/">conditions générales</a>. Vos droits légaux de consommateur ne sont pas affectés.',
    },
  ],
} satisfies LegalDoc
