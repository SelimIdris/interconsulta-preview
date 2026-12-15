/* ==========================================================================
   Interconsulta Audit AG – Version 11 «Der Haken»
   Alle Texte in beiden Sprachen. Fakten unverändert aus Version 9
   (Kundenangaben, noch nicht freigegeben). Neu sind nur Wortspiele.
   ========================================================================== */

export const contact = {
  company: 'Interconsulta Audit AG',
  street: 'Waaggasse 5',
  postal: 'CH-8001 Zürich',
  phoneDisplay: '+41 44 360 30 43',
  phoneHref: 'tel:+41443603043',
  email: 'info@interconsulta.ch',
};

export const team = [
  { name: 'Claudio Piubel', role: { de: 'Inhaber', en: 'Owner' }, photo: 'left' },
  { name: 'Roland Auer', role: { de: '', en: '' }, photo: 'center' },
  { name: 'Claudia Angele', role: { de: '', en: '' }, photo: 'right' },
];

/* Rätsel: illustrative Bilanz (keine Kundendaten). Eine Position hat einen
   Zahlendreher: 565’020.00 statt 655’020.00 → Differenz 90’000 (durch 9 teilbar). */
export const puzzle = {
  rows: [
    { de: 'Flüssige Mittel', en: 'Cash and cash equivalents', v: 412860.15 },
    { de: 'Forderungen aus Lieferungen und Leistungen', en: 'Trade receivables', v: 1284300.0 },
    { de: 'Übrige Forderungen', en: 'Other receivables', v: 38115.4 },
    { de: 'Vorräte', en: 'Inventories', v: 565020.0, truth: 655020.0 },
    { de: 'Aktive Rechnungsabgrenzung', en: 'Prepaid expenses', v: 21470.85 },
    { de: 'Sachanlagen', en: 'Property, plant and equipment', v: 2318900.0 },
    { de: 'Finanzanlagen', en: 'Financial assets', v: 150000.0 },
  ],
  total: 4880666.4,
};

const services = {
  de: [
    {
      title: 'Wirtschaftsprüfung', keywords: 'OR · Swiss GAAP FER · Konzern',
      intro: 'Stimmt Ihre Jahresrechnung, und hält sie den gesetzlichen Vorgaben stand? Wir prüfen unabhängig und erklären Ihnen das Ergebnis verständlich.',
      items: ['Ordentliche und eingeschränkte Revisionen', 'Prüfungen nach Schweizer Rechnungslegungsrecht (OR) und Swiss GAAP FER', 'Konzernrechnungsprüfungen inklusive Reporting Packages', 'Spezialprüfungen bei Gründungen, Kapitalerhöhungen, Kapitalherabsetzungen und Fusionen', 'Prüfungen bei vorzeitigen Löschungen im Handelsregister', 'Gutachten und betriebswirtschaftliche Expertisen'],
    },
    {
      title: 'Unternehmensberatung', keywords: 'Nachfolge · Bewertung · Due Diligence',
      intro: 'Steht in Ihrem Unternehmen ein grosser Schritt an? Wir begleiten Sie mit einer nüchternen Einschätzung von der Planung bis zum Abschluss.',
      items: ['Gründungen', 'Umstrukturierungen', 'Nachfolgeregelungen', 'Unternehmensbewertungen', 'Due Diligence beim Kauf und Verkauf von Unternehmen oder Teilbereichen', 'Begleitung bei Akquisitionen und Verkaufsprozessen'],
    },
    {
      title: 'Rechnungswesen', keywords: 'Abschluss · Lohn · Budget · MWST',
      intro: 'Wer sorgt dafür, dass Ihre Zahlen vollständig und aktuell sind? Wir übernehmen Abschluss, Buchhaltung und Planung oder unterstützen Ihr Team gezielt.',
      items: ['Jahresabschlüsse', 'Finanz- und Lohnbuchhaltung', 'Budgetierung und Finanzplanung', 'Mehrwertsteuerabrechnungen', 'Beratung in Rechnungslegungsfragen'],
    },
  ],
  en: [
    {
      title: 'Audit & assurance', keywords: 'CO · Swiss GAAP FER · Group',
      intro: 'Are your financial statements accurate and compliant? We audit independently and explain the result in plain terms.',
      items: ['Ordinary and limited audits', 'Audits under the Swiss Code of Obligations (CO) and Swiss GAAP FER', 'Group audits including reporting packages', 'Special audits for formations, capital increases, capital reductions and mergers', 'Audits for early deletion from the commercial register', 'Expert opinions and business appraisals'],
    },
    {
      title: 'Business advisory', keywords: 'Succession · Valuation · Due diligence',
      intro: 'Is your company facing a major step? We support you with a sober assessment, from planning to completion.',
      items: ['Company formations', 'Restructurings', 'Succession planning', 'Business valuations', 'Due diligence for the purchase and sale of companies or business units', 'Support with acquisitions and sale processes'],
    },
    {
      title: 'Accounting', keywords: 'Year-end · Payroll · Budget · VAT',
      intro: 'Who makes sure your figures are complete and up to date? We handle year-end closing, bookkeeping and planning, or support your team where needed.',
      items: ['Annual financial statements', 'Financial accounting and payroll', 'Budgeting and financial planning', 'VAT returns', 'Advice on accounting questions'],
    },
  ],
};

export const t = {
  de: {
    htmlLang: 'de-CH',
    title: 'Interconsulta Audit AG – Wir haken nach. (Prototyp Version 11)',
    ui: {
      skip: 'Zum Inhalt springen', home: 'Interconsulta Audit AG, zum Seitenanfang', nav: 'Hauptnavigation',
      menu: 'Menü', close: 'Schliessen', lang: 'Sprache wählen', checked: 'geprüft', allChecked: 'Alles geprüft',
      protocol: 'Prüfprotokoll dieser Seite',
    },
    nav: [
      ['home', 'Start'], ['idee', 'Die Idee'], ['leistungen', 'Leistungen'], ['probe', 'Die Probe'],
      ['portrait', 'Portrait'], ['team', 'Team'], ['jobs', 'Jobs'], ['kontakt', 'Kontakt'],
    ],
    menuNav: ['leistungen', 'probe', 'portrait', 'team', 'jobs', 'kontakt'],
    hero: {
      meta: ['Revision · Beratung · Rechnungswesen', 'Waaggasse 5, Zürich', 'Seit 1964'],
      title: ['Die Sache hat', 'einen Haken.'],
      answer: 'Unseren.',
      text: 'Wir prüfen Jahresrechnungen in Zürich, Zahl für Zahl. Und wir haken nach, bis alles stimmt.',
      cta: 'Gespräch vereinbaren', cta2: 'Finden Sie den Haken',
      hint: 'Klicken Sie irgendwo hin und setzen Sie Ihren eigenen Haken.', hintTouch: 'Tippen Sie irgendwo hin und setzen Sie Ihren eigenen Haken.',
      mid: ['Wir suchen den Haken an der Sache.', 'Und wenn alles stimmt, setzen wir unseren.'],
      ledger: { title: 'Bilanz per 31. Dezember', note: 'Muster AG · Aktiven · Beispiel', total: 'Total Aktiven' },
      scroll: 'Scrollen',
      hint3d: 'Klicken Sie irgendwo hin: Ihr Haken fällt aufs Blatt.', hint3dTouch: 'Tippen Sie irgendwo hin: Ihr Haken fällt aufs Blatt.',
      count: (n) => n === 1 ? '1 Haken gesetzt.' : n < 5 ? `${n} Haken gesetzt.` : n < 10 ? `${n} Haken. Sie haben ein Auge dafür.` : n < 20 ? `${n} Haken. Sollen wir über eine Stelle reden?` : `${n} Haken. Gut, Sie sind eingestellt. Fast.`,
    },
    idea: {
      kicker: 'Die Idee',
      title: ['Ein Wort.', 'Drei Bedeutungen.', 'Unser Beruf.'],
      words: [
        { w: 'der Haken', d: 'Das Zeichen neben jeder Zahl, die stimmt. Wir setzen ihn erst, wenn wir sicher sind.' },
        { w: 'einen Haken haben', d: 'Wenn etwas nicht stimmt, finden wir es. Lieber wir als später jemand anderes.' },
        { w: 'nachhaken', d: 'Wir fragen, bis wir verstehen. Freundlich, auf Augenhöhe und so lange wie nötig.' },
      ],
    },
    services: {
      kicker: 'Leistungen', title: 'Was wir abhaken.',
      lead: 'Drei Bereiche. Klar abgegrenzt. Tippen Sie auf einen Bereich für alle Punkte.',
      list: services.de, more: 'Alle Punkte', less: 'Weniger',
      independence: 'Betreffen Revision und Buchführung dasselbe Unternehmen, klären wir vorab mit Ihnen, was die Unabhängigkeitsvorschriften zulassen.',
    },
    probe: {
      kicker: 'Die Probe', title: 'Finden Sie den Haken.',
      lead: 'Diese Bilanz geht nicht auf. Eine Position stimmt nicht. Tippen Sie die Zeile an, die Sie für falsch halten.',
      sheet: 'Bilanz per 31. Dezember · Aktiven', chf: 'CHF',
      stated: 'Total gemäss Bilanz', computed: 'Nachgerechnet', diff: 'Differenz',
      hintBtn: 'Tipp vom Revisor', hint: 'Ist eine Differenz durch 9 teilbar, sind oft zwei Ziffern vertauscht. 90’000 ÷ 9 = 10’000. Suchen Sie eine Zahl, in der zwei Ziffern nebeneinander die Plätze getauscht haben könnten.',
      ok: 'stimmt', tries: (n) => n === 1 ? '1 Versuch' : `${n} Versuche`,
      found: 'Gefunden.',
      foundText: 'Ein Zahlendreher: 565’020 statt 655’020. Die Differenz von 90’000 ist durch 9 teilbar. Das ist ein klassischer Hinweis, den jeder Revisor kennt.',
      moral: 'So arbeiten wir: Wir finden den Haken, damit Ihre Zahlen ihren Haken bekommen.',
      again: 'Noch einmal', note: 'Beispielzahlen, keine Kundendaten.',
    },
    portrait: {
      kicker: 'Portrait', title: ['Seit 1964 wird', 'hier nachgehakt.'],
      statement: 'Der Name Interconsulta begleitet Zürcher Unternehmen seit 1964. Heute prüfen wir als wirtschaftlich unabhängige Revisionsgesellschaft die Abschlüsse von KMU, Stiftungen, Vereinen, Start-ups und Unternehmensgruppen. Persönlich, präzise und auf Augenhöhe.',
      figures: [['1964', 'Wurzeln in Zürich'], ['80+', 'Revisionskunden'], ['501691', 'RAB-Zulassungsnummer'], ['TREUHAND SUISSE', 'Mitglied']],
      patina: {
        kicker: 'Patina', title: ['Kupfer wird mit', 'den Jahren grün.'],
        text: 'Unsere zwei Farben sind ein und dasselbe Metall: frisches Kupfer und seine Patina. Das eine steht für Sorgfalt, das andere für Erfahrung. Wir bringen beides mit, seit 1964.',
        label: 'Jahr', hint: 'Regler ziehen oder den Haken drehen.', fresh: 'blank poliert', aged: 'Patina',
      },
      timelineLabel: 'Chronik',
      timeline: [
        ['1964', 'Die Wurzeln', 'Die Geschichte von Interconsulta beginnt in Zürich.'],
        ['2009', 'Die Zulassung', 'Zulassung als Revisionsexperte durch die Eidgenössische Revisionsaufsichtsbehörde (RAB), Nr. 501691.'],
        ['2026', 'Die Trennung', 'Seit dem 1. Januar 2026 sind Treuhand und Revision wirtschaftlich und organisatorisch getrennt.'],
        ['Heute', 'Unabhängig', 'Die Interconsulta Audit AG arbeitet weiterhin mit der Interconsulta Treuhand AG zusammen und bleibt dabei wirtschaftlich unabhängig.'],
      ],
      clientsTitle: 'Für wen wir prüfen',
      clients: ['KMU', 'Stiftungen', 'Vereine', 'Start-ups', 'Unternehmensgruppen', 'International tätige Unternehmen mit Sitz in der Schweiz', 'Privatkundinnen und Privatkunden in Beratungsmandaten'],
    },
    team: {
      kicker: 'Team', title: 'Sie sprechen mit den Menschen, die Ihr Mandat betreuen.',
      body: 'Über den Juris Verbund haben wir Zugang zu qualifizierten Partnern, wenn ein Mandat zusätzliches Fachwissen verlangt.',
      stats: [['3', 'qualifizierte Revisionsfachleute'], ['2', 'zugelassene Revisionsexperten'], ['80+', 'Jahre gemeinsame Prüfungserfahrung']],
      notice: 'Illustrative Platzhalterbilder. Die Fotos zeigen nicht die genannten Personen.',
    },
    jobs: {
      kicker: 'Jobs', title: ['Sie haken', 'gerne nach?'],
      body: 'Dann sollten wir uns kennenlernen. Zurzeit sind keine Stellen offen, aber Spontanbewerbungen sind jederzeit willkommen. Erzählen Sie uns kurz, wer Sie sind und was Sie interessiert.',
      cta: 'Spontanbewerbung schreiben', subject: 'Spontanbewerbung',
    },
    contact: {
      kicker: 'Kontakt',
      docLabel: 'Vermerk der Revisionsstelle',
      docTo: 'an die Besucherinnen und Besucher dieser Website',
      p1: 'Wir haben diese Website geprüft: drei Dienstleistungen, eine Geschichte seit 1964, ein Team und eine Adresse an der Waaggasse.',
      p2: 'Nach unserer Beurteilung ist alles vollständig. Bis auf einen Punkt: Ihr Anruf fehlt noch.',
      p3: 'Wir empfehlen, ihn nachzuholen.',
      place: 'Zürich',
      sign: 'Interconsulta Audit AG',
      enclosures: 'Beilagen',
      phone: 'Telefon', email: 'E-Mail', address: 'Adresse', copy: 'Adresse kopieren', copied: 'Adresse kopiert',
      stamp: 'INTERCONSULTA AUDIT AG · ZÜRICH · WIR HAKEN NACH · ',
    },
    footer: {
      claim: ['Auf Augenhöhe.', 'Mit Weitblick.'],
      logo: 'Das Zeichen: Idee, Konstruktion, Anwendungen →',
      proto: 'Prototyp Version 11 · nicht veröffentlicht · Bild «Kupfertinte» KI-generiert (FLUX)',
      legal: 'Impressum und Datenschutz folgen vor der Veröffentlichung.',
      top: 'Nach oben',
    },
  },

  en: {
    htmlLang: 'en',
    title: 'Interconsulta Audit AG – We follow up. (Prototype version 11)',
    ui: {
      skip: 'Skip to content', home: 'Interconsulta Audit AG, back to top', nav: 'Main navigation',
      menu: 'Menu', close: 'Close', lang: 'Choose language', checked: 'checked', allChecked: 'All checked',
      protocol: 'Audit log of this page',
    },
    nav: [
      ['home', 'Start'], ['idee', 'The idea'], ['leistungen', 'Services'], ['probe', 'The test'],
      ['portrait', 'About'], ['team', 'Team'], ['jobs', 'Careers'], ['kontakt', 'Contact'],
    ],
    menuNav: ['leistungen', 'probe', 'portrait', 'team', 'jobs', 'kontakt'],
    hero: {
      meta: ['Audit · Advisory · Accounting', 'Waaggasse 5, Zurich', 'Since 1964'],
      title: ['There’s', 'a catch.'],
      answer: 'Ours.',
      text: 'We audit financial statements in Zurich, figure by figure. And we follow up until every one gets its tick.',
      cta: 'Arrange a conversation', cta2: 'Find the catch',
      hint: 'Click anywhere and set a tick of your own.', hintTouch: 'Tap anywhere and set a tick of your own.',
      mid: ['We look for the catch.', 'And when everything adds up, we set our tick.'],
      ledger: { title: 'Balance sheet at 31 December', note: 'Sample Ltd · Assets · example', total: 'Total assets' },
      scroll: 'Scroll',
      hint3d: 'Click anywhere: your tick drops onto the sheet.', hint3dTouch: 'Tap anywhere: your tick drops onto the sheet.',
      count: (n) => n === 1 ? '1 tick set.' : n < 5 ? `${n} ticks set.` : n < 10 ? `${n} ticks. You have an eye for it.` : n < 20 ? `${n} ticks. Shall we talk about a job?` : `${n} ticks. Fine, you’re hired. Almost.`,
    },
    idea: {
      kicker: 'The idea',
      title: ['One mark.', 'Three meanings.', 'Our profession.'],
      words: [
        { w: 'the tick', d: 'The mark next to every figure that is right. We only set it once we are sure.' },
        { w: 'the catch', d: 'If something is off, we find it. Better us now than someone else later.' },
        { w: 'the follow-up', d: 'We ask until we understand. Politely, on equal terms, and for as long as it takes.' },
      ],
    },
    services: {
      kicker: 'Services', title: 'What we tick off.',
      lead: 'Three areas. Clearly separated. Tap an area to see every point.',
      list: services.en, more: 'All points', less: 'Less',
      independence: 'Where audit and bookkeeping concern the same company, we clarify with you in advance what the independence rules permit.',
    },
    probe: {
      kicker: 'The test', title: 'Find the catch.',
      lead: 'This balance sheet does not add up. One line is wrong. Tap the line you think is wrong.',
      sheet: 'Balance sheet at 31 December · Assets', chf: 'CHF',
      stated: 'Total per balance sheet', computed: 'Recalculated', diff: 'Difference',
      hintBtn: 'An auditor’s tip', hint: 'If a difference is divisible by 9, two digits have often been swapped. 90’000 ÷ 9 = 10’000. Look for a figure in which two neighbouring digits might have changed places.',
      ok: 'correct', tries: (n) => n === 1 ? '1 try' : `${n} tries`,
      found: 'Found it.',
      foundText: 'A transposition: 565’020 instead of 655’020. The difference of 90’000 is divisible by 9, a classic clue every auditor knows.',
      moral: 'That is how we work: we find the catch, so that your figures get their tick.',
      again: 'Try again', note: 'Sample figures, no client data.',
    },
    portrait: {
      kicker: 'About', title: ['Following up', 'since 1964.'],
      statement: 'The Interconsulta name has accompanied Zurich businesses since 1964. Today, as an economically independent audit firm, we audit the financial statements of SMEs, foundations, associations, start-ups and corporate groups. Personal, precise and on equal terms.',
      figures: [['1964', 'Roots in Zurich'], ['80+', 'Audit clients'], ['501691', 'RAB licence number'], ['TREUHAND SUISSE', 'Member']],
      patina: {
        kicker: 'Patina', title: ['Copper turns green', 'with the years.'],
        text: 'Our two colours are one and the same metal: fresh copper and its patina. One stands for care, the other for experience. We bring both, and have done since 1964.',
        label: 'Year', hint: 'Drag the slider or spin the tick.', fresh: 'freshly polished', aged: 'patina',
      },
      timelineLabel: 'Timeline',
      timeline: [
        ['1964', 'The roots', 'The story of Interconsulta begins in Zurich.'],
        ['2009', 'The licence', 'Licensed as an audit expert by the Federal Audit Oversight Authority (FAOA/RAB), No. 501691.'],
        ['2026', 'The separation', 'Since 1 January 2026, the fiduciary and audit businesses have been separated economically and organisationally.'],
        ['Today', 'Independent', 'Interconsulta Audit AG continues to cooperate with Interconsulta Treuhand AG while remaining economically independent.'],
      ],
      clientsTitle: 'Who we audit',
      clients: ['SMEs', 'Foundations', 'Associations', 'Start-ups', 'Corporate groups', 'International businesses based in Switzerland', 'Private clients in advisory mandates'],
    },
    team: {
      kicker: 'Team', title: 'You speak with the people who handle your mandate.',
      body: 'Through the Juris Verbund network we have access to qualified partners when a mandate calls for additional expertise.',
      stats: [['3', 'qualified auditors'], ['2', 'licensed audit experts'], ['80+', 'years of combined audit experience']],
      notice: 'Illustrative placeholder images. The photos do not depict the named individuals.',
    },
    jobs: {
      kicker: 'Careers', title: ['You like to', 'follow up?'],
      body: 'Then we should meet. There are currently no open positions, but unsolicited applications are always welcome. Tell us briefly who you are and what interests you.',
      cta: 'Write an unsolicited application', subject: 'Unsolicited application',
    },
    contact: {
      kicker: 'Contact',
      docLabel: 'Auditor’s note',
      docTo: 'to the visitors of this website',
      p1: 'We have audited this website: three services, a history going back to 1964, one team and an address on Waaggasse.',
      p2: 'In our opinion, everything is complete. Except for one item: your call is still missing.',
      p3: 'We recommend that it be made.',
      place: 'Zurich',
      sign: 'Interconsulta Audit AG',
      enclosures: 'Enclosures',
      phone: 'Phone', email: 'Email', address: 'Address', copy: 'Copy address', copied: 'Address copied',
      stamp: 'INTERCONSULTA AUDIT AG · ZURICH · WE FOLLOW UP · ',
    },
    footer: {
      claim: ['A personal approach.', 'A wider perspective.'],
      logo: 'The mark: idea, construction, applications →',
      proto: 'Prototype version 11 · not published · «Copper ink» image AI-generated (FLUX)',
      legal: 'Legal notice and privacy policy will follow before publication.',
      top: 'Back to top',
    },
  },
};
