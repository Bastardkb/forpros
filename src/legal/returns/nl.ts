import type { LegalDoc } from '../types'

export default {
  title: 'Retourbeleid',
  description: 'Hoe je een toetsenbord van {brand} retourneert en hoe garantiereparaties werken.',
  updated: 'Laatst bijgewerkt: 17 december 2026',
  blocks: [
    { h: '30 dagen retour' },
    {
      p: 'Je kunt een toetsenbord binnen 30 dagen na ontvangst retourneren, zonder opgave van reden. Dat is ruimer dan de bedenktijd van 14 dagen die consumenten volgens de EU-wet hebben, en het geldt ook voor zakelijke bestellingen.',
    },

    { h: 'Zo retourneer je' },
    {
      steps: [
        'Mail binnen 30 dagen na levering naar {email} met je bestelnummer. We sturen je het retouradres en de instructies.',
        'Verpak het toetsenbord met alles wat erbij zat (kabel, tenting-steunen, keycaps en eventuele accessoires), indien mogelijk in de originele verpakking.',
        'Verstuur het met een service met track-and-trace. De retourkosten zijn voor jou.',
      ],
    },

    { h: 'Staat van het product' },
    {
      p: 'Je mag het toetsenbord uitproberen zoals je in een winkel zou doen. Komt het beschadigd, aangepast of met ontbrekende onderdelen terug, dan kunnen we de waardevermindering op het terug te betalen bedrag inhouden.',
    },

    { h: 'Terugbetaling' },
    {
      p: 'We betalen het bedrag dat je hebt betaald terug, inclusief de oorspronkelijke standaard verzendkosten, binnen 14 dagen na ontvangst van de retour, via de betaalmethode die je voor de bestelling hebt gebruikt.',
    },

    { h: 'Uitzonderingen' },
    {
      p: 'Toetsenborden die volgens jouw specificaties zijn gebouwd, zoals met aangepaste switches of andere opties buiten ons standaardassortiment, kunnen niet worden geretourneerd. We laten het je voor je bestelling weten als dit van toepassing is.',
    },

    { h: 'Gebreken en garantie' },
    {
      p: 'Komt er iets beschadigd of verkeerd aan, mail ons dan binnen 5 werkdagen na levering met een foto. Gebreken die je later ontdekt, vallen onder onze garantie van 3 jaar op onderdelen en reparaties: mail ons, dan repareren of vervangen we het toetsenbord en betalen we de verzending. Normale slijtage, schade door verkeerd gebruik en wijzigingen zonder ons akkoord vallen er niet onder.',
    },
    {
      p: 'Alle details staan in onze <a class="link" href="/terms/">algemene voorwaarden</a>. Je wettelijke rechten als consument blijven onverminderd van kracht.',
    },
  ],
} satisfies LegalDoc
