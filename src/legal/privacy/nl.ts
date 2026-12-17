import type { LegalDoc } from '../types'

export default {
  title: 'Privacybeleid',
  description: 'Hoe {brand} met je persoonsgegevens omgaat.',
  updated: 'Laatst bijgewerkt: 17 december 2026',
  blocks: [
    { h: 'Wie we zijn' },
    {
      p: '{brand} wordt gerund door {operator}, eenmanszaak, Oudelandstraat 60, 3312 JS Dordrecht, ingeschreven bij de Kamer van Koophandel (KvK) onder nummer {kvk}. Wij zijn de verwerkingsverantwoordelijke voor de persoonsgegevens hieronder. Mail voor elke privacyvraag of elk verzoek naar {email}.',
    },

    { h: 'Wat we verzamelen en waarom' },
    {
      p: '<strong>Offerteaanvragen.</strong> Als je het offerteformulier verstuurt, ontvangen we je naam, e-mailadres, bedrijf, telefoonnummer, land, het toetsenbord en aantal waarin je interesse hebt, je opmerkingen en de taal die je op de site gebruikte. We gebruiken dit om je aanvraag te beantwoorden en een offerte op te stellen. Het formulier komt in onze inbox terecht via een formulierdienst die het namens ons verwerkt.',
    },
    {
      p: '<strong>Bestellingen.</strong> Als je bestelt, gebruiken we je naam, e-mailadres, factuur- en afleveradres, bedrijfs- en btw-gegevens (indien van toepassing) en de gegevens van je bestelling om de bestelling te leveren, de factuur te sturen en retouren en garantieclaims af te handelen. Betalingen worden verwerkt door onze betaalprovider, Stripe. Wij zien en bewaren je volledige kaartgegevens niet.',
    },
    {
      p: '<strong>E-mails.</strong> Als je ons mailt, bewaren we de correspondentie om je te antwoorden en om vast te leggen wat is afgesproken.',
    },
    {
      p: 'We verwerken deze gegevens omdat dat nodig is om je aanvraag te beantwoorden of de overeenkomst met je uit te voeren, en voor facturen en bestelgegevens omdat de wet ons verplicht ze te bewaren.',
    },

    { h: 'Cookies en tracking' },
    {
      p: 'We gebruiken geen analytische of advertentiecookies. De site bewaart je taalkeuze, en of je de cookiemelding hebt gesloten, in de lokale opslag van je browser, zodat die bij je volgende bezoek onthouden worden. Dit verlaat je apparaat nooit.',
    },
    {
      p: 'Het reviewgedeelte op de homepage laadt een widget van WiserReview. Daarbij gaan je IP-adres en browsergegevens naar WiserReview, dat eigen cookies kan plaatsen en deze gegevens verwerkt volgens zijn eigen privacybeleid. De site wordt gehost op GitHub Pages, dat je IP-adres kan vastleggen voor de beveiliging en werking van de dienst.',
    },

    { h: 'Met wie we gegevens delen' },
    {
      p: 'We delen persoonsgegevens alleen met de partijen die ze nodig hebben om onze dienst te leveren: onze betaalprovider, onze formulier- en e-mailproviders en de vervoerder die je bestelling verzendt (naam, adres en telefoonnummer). We verkopen je gegevens niet en gebruiken ze niet voor advertenties. Sommige van deze providers zijn gevestigd buiten de Europese Economische Ruimte; in dat geval vallen de doorgiften onder de waarborgen die de AVG vereist, zoals de EU-modelcontractbepalingen.',
    },

    { h: 'Hoe lang we gegevens bewaren' },
    {
      p: 'Offerteaanvragen en e-mails die niet tot een bestelling leiden, verwijderen we binnen twee jaar. Facturen en bestelgegevens bewaren we zeven jaar, zoals de Nederlandse belastingwet vereist.',
    },

    { h: 'Je rechten' },
    {
      p: 'Je kunt ons vragen je persoonsgegevens in te zien, te corrigeren of te verwijderen, de verwerking te beperken of er bezwaar tegen te maken, of ze in een overdraagbaar formaat aan je te sturen. Mail naar {email} en we antwoorden binnen een maand. Ben je niet tevreden over hoe we met je gegevens omgaan, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens of bij de toezichthouder in je eigen land.',
    },

    { h: 'Wijzigingen' },
    { p: 'We kunnen dit beleid bijwerken. De datum bovenaan laat zien wanneer het voor het laatst is gewijzigd.' },
  ],
} satisfies LegalDoc
