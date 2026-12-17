import type { LegalDoc } from '../types'

export default {
  title: 'Rückgaberichtlinie',
  description: 'So senden Sie eine Tastatur von {brand} zurück, und so funktionieren Garantiereparaturen.',
  updated: 'Zuletzt aktualisiert: 17. Dezember 2026',
  blocks: [
    { h: '30 Tage Rückgabe' },
    {
      p: 'Sie können eine Tastatur innerhalb von 30 Tagen nach Erhalt ohne Angabe von Gründen zurückgeben. Das geht über die 14-tägige Widerrufsfrist hinaus, die Verbrauchern nach EU-Recht zusteht, und gilt auch für Bestellungen von Unternehmen.',
    },

    { h: 'So geben Sie zurück' },
    {
      steps: [
        'Schreiben Sie innerhalb von 30 Tagen nach Lieferung an {email} und nennen Sie Ihre Bestellnummer. Wir antworten mit der Rücksendeadresse und einer Anleitung.',
        'Verpacken Sie die Tastatur mit allem, was mitgeliefert wurde (Kabel, Tenting-Füße, Tastenkappen und etwaiges Zubehör), wenn möglich in der Originalverpackung.',
        'Senden Sie sie mit einem Versanddienst mit Sendungsverfolgung. Die Rücksendekosten tragen Sie.',
      ],
    },

    { h: 'Zustand' },
    {
      p: 'Sie können die Tastatur so ausprobieren, wie Sie es in einem Geschäft tun würden. Kommt sie beschädigt, verändert oder unvollständig zurück, können wir den Wertverlust von der Erstattung abziehen.',
    },

    { h: 'Erstattung' },
    {
      p: 'Wir erstatten den gezahlten Preis einschließlich der ursprünglichen Standardversandkosten innerhalb von 14 Tagen nach Eingang der Rücksendung, über die Zahlungsart, die Sie für die Bestellung verwendet haben.',
    },

    { h: 'Ausnahmen' },
    {
      p: 'Tastaturen, die nach Ihren eigenen Vorgaben gebaut wurden, etwa mit individuellen Switches oder anderen Optionen außerhalb unseres Standardsortiments, können nicht zurückgegeben werden. Wir weisen Sie vor der Bestellung darauf hin, wenn dies zutrifft.',
    },

    { h: 'Mängel und Garantie' },
    {
      p: 'Kommt etwas beschädigt oder falsch an, schreiben Sie uns innerhalb von 5 Werktagen nach Lieferung mit einem Foto. Später entdeckte Mängel sind durch unsere 3-Jahres-Garantie auf Teile und Reparaturen abgedeckt: Schreiben Sie uns, dann reparieren oder ersetzen wir die Tastatur und übernehmen den Versand. Normale Abnutzung, Schäden durch unsachgemäßen Gebrauch und Änderungen ohne unsere Zustimmung sind nicht abgedeckt.',
    },
    {
      p: 'Alle Einzelheiten finden Sie in unseren <a class="link" href="/terms/">AGB</a>. Ihre gesetzlichen Rechte als Verbraucher bleiben unberührt.',
    },
  ],
} satisfies LegalDoc
