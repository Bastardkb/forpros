import type { LegalDoc } from '../types'

export default {
  title: 'Datenschutzerklärung',
  description: 'Wie {brand} mit Ihren personenbezogenen Daten umgeht.',
  updated: 'Zuletzt aktualisiert: 17. Dezember 2026',
  blocks: [
    { h: 'Wer wir sind' },
    {
      p: '{brand} wird betrieben von {operator}, Einzelunternehmer, Oudelandstraat 60, 3312 JS Dordrecht, Niederlande, eingetragen bei der niederländischen Handelskammer (KvK) unter der Nummer {kvk}. Wir sind der Verantwortliche für die unten beschriebenen personenbezogenen Daten. Für Fragen oder Anträge zum Datenschutz schreiben Sie an {email}.',
    },

    { h: 'Was wir erheben und warum' },
    {
      p: '<strong>Angebotsanfragen.</strong> Wenn Sie das Angebotsformular senden, erhalten wir Ihren Namen, Ihre E-Mail-Adresse, Ihr Unternehmen, Ihre Telefonnummer, Ihr Land, die gewünschte Tastatur und Menge, Ihre Anmerkungen und die Sprache, die Sie auf der Website genutzt haben. Wir verwenden diese Angaben, um Ihre Anfrage zu beantworten und ein Angebot zu erstellen. Das Formular wird über einen Formulardienst, der es in unserem Auftrag verarbeitet, an unser Postfach zugestellt.',
    },
    {
      p: '<strong>Bestellungen.</strong> Wenn Sie bestellen, verwenden wir Ihren Namen, Ihre E-Mail-Adresse, Rechnungs- und Lieferadresse, Unternehmens- und USt-Angaben (falls vorhanden) und die Bestelldaten, um die Bestellung zu liefern, die Rechnung zu senden und Rücksendungen und Garantiefälle abzuwickeln. Zahlungen werden von unserem Zahlungsdienstleister Stripe abgewickelt. Ihre vollständigen Kartendaten sehen und speichern wir nicht.',
    },
    {
      p: '<strong>E-Mails.</strong> Wenn Sie uns schreiben, bewahren wir die Korrespondenz auf, um Ihnen zu antworten und festzuhalten, was vereinbart wurde.',
    },
    {
      p: 'Wir verarbeiten diese Daten, weil dies zur Beantwortung Ihrer Anfrage oder zur Erfüllung des Vertrags mit Ihnen erforderlich ist, und bei Rechnungen und Bestelldaten, weil wir gesetzlich zur Aufbewahrung verpflichtet sind.',
    },

    { h: 'Cookies und Tracking' },
    {
      p: 'Wir verwenden keine Analyse- oder Werbe-Cookies. Die Website speichert Ihre Sprachwahl und ob Sie den Cookie-Hinweis geschlossen haben im lokalen Speicher Ihres Browsers, damit beides bei Ihrem nächsten Besuch erhalten bleibt. Diese Angaben verlassen Ihr Gerät nie.',
    },
    {
      p: 'Der Bewertungsbereich auf der Startseite lädt ein Widget von WiserReview. Dabei werden Ihre IP-Adresse und Browserangaben an WiserReview übermittelt, das eigene Cookies setzen kann und diese Daten nach seiner eigenen Datenschutzerklärung verarbeitet. Die Website wird bei GitHub Pages gehostet, das Ihre IP-Adresse für die Sicherheit und den Betrieb des Dienstes protokollieren kann.',
    },

    { h: 'An wen wir Daten weitergeben' },
    {
      p: 'Wir geben personenbezogene Daten nur an die Stellen weiter, die sie zur Erbringung unserer Leistung benötigen: unseren Zahlungsdienstleister, unsere Formular- und E-Mail-Anbieter und den Versanddienst, der Ihre Bestellung zustellt (Name, Adresse und Telefonnummer). Wir verkaufen Ihre Daten nicht und nutzen sie nicht für Werbung. Einige dieser Anbieter haben ihren Sitz außerhalb des Europäischen Wirtschaftsraums; in diesem Fall sind die Übermittlungen durch die von der DSGVO geforderten Garantien abgesichert, etwa die EU-Standardvertragsklauseln.',
    },

    { h: 'Wie lange wir Daten speichern' },
    {
      p: 'Angebotsanfragen und E-Mails, die nicht zu einer Bestellung führen, löschen wir innerhalb von zwei Jahren. Rechnungen und Bestelldaten bewahren wir sieben Jahre auf, wie es das niederländische Steuerrecht vorschreibt.',
    },

    { h: 'Ihre Rechte' },
    {
      p: 'Sie können verlangen, Auskunft über Ihre personenbezogenen Daten zu erhalten, sie zu berichtigen oder zu löschen, ihre Verarbeitung einzuschränken oder ihr zu widersprechen, oder sie in einem übertragbaren Format zu erhalten. Schreiben Sie an {email}; wir antworten innerhalb eines Monats. Wenn Sie mit unserem Umgang mit Ihren Daten nicht zufrieden sind, können Sie sich bei der niederländischen Datenschutzbehörde (Autoriteit Persoonsgegevens) oder bei der Aufsichtsbehörde in Ihrem Land beschweren.',
    },

    { h: 'Änderungen' },
    { p: 'Wir können diese Erklärung aktualisieren. Das Datum oben zeigt, wann sie zuletzt geändert wurde.' },
  ],
} satisfies LegalDoc
