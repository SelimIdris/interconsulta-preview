/* ==========================================================================
   Interconsulta Audit AG – Inhalte (beide Sprachen)
   --------------------------------------------------------------------------
   Alle sichtbaren Texte stehen hier. Leere Strings ("") werden nicht
   angezeigt. Firmenangaben sind Kundenangaben und noch nicht freigegeben.
   ========================================================================== */

export const LANGS = ['de', 'en'];
export const DEFAULT_LANG = 'de';
export const HTML_LANG = { de: 'de-CH', en: 'en' };

/* Reihenfolge = Dramaturgie der Seite. Slugs sind pro Sprache teilbar. */
export const sections = [
  { key: 'home',     slug: { de: 'home',             en: 'home' } },
  { key: 'portrait', slug: { de: 'portrait',         en: 'about' } },
  { key: 'services', slug: { de: 'dienstleistungen', en: 'services' } },
  { key: 'team',     slug: { de: 'team',             en: 'team' } },
  { key: 'jobs',     slug: { de: 'jobs',             en: 'careers' } },
  { key: 'contact',  slug: { de: 'kontakt',          en: 'contact' } },
];

export const services = [
  {
    key: 'audit',
    slug: { de: 'wirtschaftspruefung', en: 'audit-assurance' },
    title: { de: 'Wirtschaftsprüfung', en: 'Audit & assurance' },
    pun: { de: 'Zweimal hinschauen. Einmal verständlich erklären.', en: 'We look twice. And explain it once, clearly.' },
    keywords: { de: 'OR · Swiss GAAP FER · Konzern', en: 'CO · Swiss GAAP FER · Group' },
    intro: {
      de: 'Stimmt Ihre Jahresrechnung, und hält sie den gesetzlichen Vorgaben stand? Wir prüfen unabhängig und erklären Ihnen das Ergebnis verständlich.',
      en: 'Are your financial statements accurate and compliant? We audit independently and explain the result in plain terms.',
    },
    items: {
      de: [
        'Ordentliche und eingeschränkte Revisionen',
        'Prüfungen nach Schweizer Rechnungslegungsrecht (OR) und Swiss GAAP FER',
        'Konzernrechnungsprüfungen inklusive Reporting Packages',
        'Spezialprüfungen bei Gründungen, Kapitalerhöhungen, Kapitalherabsetzungen und Fusionen',
        'Prüfungen bei vorzeitigen Löschungen im Handelsregister',
        'Gutachten und betriebswirtschaftliche Expertisen',
      ],
      en: [
        'Ordinary and limited audits',
        'Audits under the Swiss Code of Obligations (CO) and Swiss GAAP FER',
        'Group audits including reporting packages',
        'Special audits for formations, capital increases, capital reductions and mergers',
        'Audits for early deletion from the commercial register',
        'Expert opinions and business appraisals',
      ],
    },
  },
  {
    key: 'advisory',
    slug: { de: 'unternehmensberatung', en: 'business-advisory' },
    title: { de: 'Unternehmensberatung', en: 'Business advisory' },
    pun: { de: 'Rat, der sich rechnet.', en: 'Advice that adds up.' },
    keywords: { de: 'Nachfolge · Bewertung · Due Diligence', en: 'Succession · Valuation · Due diligence' },
    intro: {
      de: 'Steht in Ihrem Unternehmen ein grosser Schritt an? Wir begleiten Sie mit einer nüchternen Einschätzung von der Planung bis zum Abschluss.',
      en: 'Is your company facing a major step? We support you with a sober assessment, from planning to completion.',
    },
    items: {
      de: [
        'Gründungen',
        'Umstrukturierungen',
        'Nachfolgeregelungen',
        'Unternehmensbewertungen',
        'Due Diligence beim Kauf und Verkauf von Unternehmen oder Teilbereichen',
        'Begleitung bei Akquisitionen und Verkaufsprozessen',
      ],
      en: [
        'Company formations',
        'Restructurings',
        'Succession planning',
        'Business valuations',
        'Due diligence for the purchase and sale of companies or business units',
        'Support with acquisitions and sale processes',
      ],
    },
  },
  {
    key: 'accounting',
    slug: { de: 'rechnungswesen', en: 'accounting' },
    title: { de: 'Rechnungswesen', en: 'Accounting' },
    pun: { de: 'Damit die Rechnung aufgeht.', en: 'Books that balance. Minds at ease.' },
    keywords: { de: 'Abschluss · Lohn · Budget · MWST', en: 'Year-end · Payroll · Budget · VAT' },
    intro: {
      de: 'Wer sorgt dafür, dass Ihre Zahlen vollständig und aktuell sind? Wir übernehmen Abschluss, Buchhaltung und Planung oder unterstützen Ihr Team gezielt.',
      en: 'Who makes sure your figures are complete and up to date? We handle year-end closing, bookkeeping and planning, or support your team where needed.',
    },
    items: {
      de: [
        'Jahresabschlüsse',
        'Finanz- und Lohnbuchhaltung',
        'Budgetierung und Finanzplanung',
        'Mehrwertsteuerabrechnungen',
        'Beratung in Rechnungslegungsfragen',
      ],
      en: [
        'Annual financial statements',
        'Financial accounting and payroll',
        'Budgeting and financial planning',
        'VAT returns',
        'Advice on accounting questions',
      ],
    },
  },
];

/* Team. Leere Funktionen und Bios bleiben leer, bis sie freigegeben sind.
   photo: Ausschnitt aus dem Platzhalter-Streifen (left | center | right). */
export const team = [
  { key: 'piubel', name: 'Claudio Piubel', initials: 'CP', role: { de: 'Inhaber', en: 'Owner' }, bio: { de: '', en: '' }, photo: 'left' },
  { key: 'auer', name: 'Roland Auer', initials: 'RA', role: { de: '', en: '' }, bio: { de: '', en: '' }, photo: 'center' },
  { key: 'angele', name: 'Claudia Angele', initials: 'CA', role: { de: '', en: '' }, bio: { de: '', en: '' }, photo: 'right' },
];
export const teamPhoto = 'assets/team-placeholder.jpg';

export const contact = {
  company: 'Interconsulta Audit AG',
  street: 'Waaggasse 5',
  postal: 'CH-8001 Zürich',
  phoneDisplay: '+41 44 360 30 43',
  phoneHref: 'tel:+41443603043',
  email: 'info@interconsulta.ch',
};

/* Offene Stellen. Leer = Hinweis «keine offenen Stellen».
   Beispiel: { title: { de: '…', en: '…' }, meta: { de: '80–100 %', en: '80–100%' } } */
export const openings = [];

/* Illustratives Kontenblatt unter der Linse (keine echten Kundendaten). */
export const ledger = {
  de: [
    ['Flüssige Mittel', '412’860.15'], ['Forderungen aus L+L', '1’284’300.00'], ['Übrige Forderungen', '38’115.40'],
    ['Vorräte', '655’020.00'], ['Aktive Rechnungsabgrenzung', '21’470.85'], ['Sachanlagen', '2’318’900.00'],
    ['Finanzanlagen', '150’000.00'], ['Total Aktiven', '4’880’666.40'], ['Verbindlichkeiten aus L+L', '524’318.70'],
    ['Passive Rechnungsabgrenzung', '88’204.25'], ['Langfristige Finanzverbindlichkeiten', '1’200’000.00'],
    ['Rückstellungen', '96’500.00'], ['Aktienkapital', '500’000.00'], ['Gesetzliche Gewinnreserve', '250’000.00'],
    ['Gewinnvortrag', '1’811’253.30'], ['Jahresergebnis', '410’390.15'], ['Total Passiven', '4’880’666.40'],
    ['Nettoerlöse', '9’742’115.80'], ['Materialaufwand', '−4’102’660.35'], ['Personalaufwand', '−3’215’480.00'],
    ['Abschreibungen', '−286’300.00'], ['Finanzergebnis', '−18’204.10'], ['Direkte Steuern', '−96’410.00'],
  ],
  en: [
    ['Cash and cash equivalents', '412’860.15'], ['Trade receivables', '1’284’300.00'], ['Other receivables', '38’115.40'],
    ['Inventories', '655’020.00'], ['Prepaid expenses', '21’470.85'], ['Property, plant and equipment', '2’318’900.00'],
    ['Financial assets', '150’000.00'], ['Total assets', '4’880’666.40'], ['Trade payables', '524’318.70'],
    ['Accrued liabilities', '88’204.25'], ['Long-term financial liabilities', '1’200’000.00'],
    ['Provisions', '96’500.00'], ['Share capital', '500’000.00'], ['Statutory retained earnings', '250’000.00'],
    ['Retained earnings', '1’811’253.30'], ['Net profit for the year', '410’390.15'], ['Total liabilities and equity', '4’880’666.40'],
    ['Net revenue', '9’742’115.80'], ['Cost of materials', '−4’102’660.35'], ['Personnel expenses', '−3’215’480.00'],
    ['Depreciation', '−286’300.00'], ['Financial result', '−18’204.10'], ['Direct taxes', '−96’410.00'],
  ],
};

/* Kampagnenzeilen des Kunden: bewusst nicht verwendet (Sport-Bezug). */
export const campaignLines = [
  'Wir prüfen, Sie spielen.', 'Präzision auf dem Platz. Vertrauen in der Prüfung.',
  'Wir behalten den Überblick, auch wenn es spannend wird.', 'Vertrauen ist unser Heimspiel.',
  'Kompetenz. Teamgeist. Fairness.', 'Immer am Ball. Immer unabhängig.', 'Präzise im Spiel. Klar in der Sache.',
  'Fair geprüft. Stark beraten.', 'Wir kennen die Spielregeln.', 'Prüfung mit Spielverständnis.', 'Fairplay beginnt mit Vertrauen.',
];

/* ------------------------------------------------------------------------ */
export const t = {
  de: {
    meta: {
      title: 'Interconsulta Audit AG – Revision in Zürich',
      description: 'Interconsulta Audit AG: Revision, Unternehmensberatung und Rechnungswesen in Zürich. Auf Augenhöhe. Mit Weitblick.',
    },
    ui: {
      skip: 'Zum Inhalt springen',
      homeLink: 'Interconsulta Audit AG, zum Seitenanfang',
      mainNav: 'Hauptnavigation',
      menuOpen: 'Menü', menuClose: 'Schliessen',
      menuLabel: 'Menü öffnen', menuLabelClose: 'Menü schliessen',
      langSwitch: 'Sprache wählen', langDe: 'Deutsch', langEn: 'English',
      backToTop: 'Nach oben',
      share: 'Link teilen', shareDone: 'Link kopiert', shareFail: 'Kopieren nicht möglich',
      prototype: 'Prototyp · Version 3 · nicht veröffentlicht',
      legal: 'Impressum und Datenschutz folgen vor der Veröffentlichung.',
      footerNav: 'Fussnavigation',
      cursorOpen: 'Öffnen', cursorClose: 'Schliessen', cursorCall: 'Anrufen', cursorWrite: 'Schreiben', cursorGo: 'Los', cursorStamp: 'Stempeln',
      localTime: 'Zürich',
    },
    nav: { home: 'Home', team: 'Team', portrait: 'Portrait', services: 'Dienstleistungen', contact: 'Kontakt', jobs: 'Jobs' },
    hero: {
      metaLeft: 'Revision · Beratung · Rechnungswesen',
      metaCenter: 'Seit 1964',
      title: ['Auf Herz und [-Nieren]', '[+Konten] geprüft.'],
      positioning: 'Das Revisionsdienstleistungsunternehmen in Zürich',
      sentence: 'Der Name Interconsulta steht in Zürich seit 1964 für Prüfungen, die mit einem Gespräch beginnen.',
      ctaPrimary: 'Gespräch vereinbaren',
      ctaSecondary: 'Leistungen entdecken',
      stamp: {
        main: 'Geprüft',
        ring: 'Interconsulta Audit AG ★ Zürich ★ seit 1964 ★',
        words: ['Stimmt', 'Abgehakt', 'Soll = Haben', 'Testiert', 'Geht auf', 'Geprüft'],
        hint: 'Selbst stempeln',
        locale: 'de-CH',
      },
      scroll: 'Scrollen',
    },
    marquee: ['Wirtschaftsprüfung', 'Unternehmensberatung', 'Rechnungswesen', 'Auf Augenhöhe', 'Mit Weitblick', 'Zürich seit 1964'],
    portrait: {
      index: '01',
      title: 'Portrait',
      pun: 'Unterm Strich zählt [die Zahl|der Mensch].',
      statement:
        'Der Name Interconsulta begleitet Zürcher Unternehmen seit 1964. Heute prüfen wir als wirtschaftlich unabhängige Revisionsgesellschaft die Abschlüsse von KMU, Stiftungen, Vereinen, Start-ups und Unternehmensgruppen. Persönlich, präzise und auf Augenhöhe.',
      figures: [
        { value: 1964, from: 1900, label: 'Wurzeln in Zürich' },
        { value: 80, suffix: '+', label: 'Revisionskunden' },
        { text: '501691', label: 'RAB-Zulassungsnummer' },
        { text: 'TREUHAND SUISSE', label: 'Mitglied' },
      ],
      timelineLabel: 'Chronik',
      timeline: [
        { year: '1964', title: 'Die Wurzeln', text: 'Die Geschichte von Interconsulta beginnt in Zürich.' },
        { year: '2009', title: 'Die Zulassung', text: 'Zulassung als Revisionsexperte durch die Eidgenössische Revisionsaufsichtsbehörde (RAB), Nr. 501691.' },
        { year: '2026', title: 'Die Trennung', text: 'Seit dem 1. Januar 2026 sind Treuhand und Revision wirtschaftlich und organisatorisch getrennt.' },
        { year: 'Heute', title: 'Unabhängig', text: 'Die Interconsulta Audit AG arbeitet weiterhin mit der Interconsulta Treuhand AG zusammen und bleibt dabei wirtschaftlich unabhängig.' },
      ],
      clientsTitle: 'Für wen wir prüfen',
      clients: ['KMU', 'Stiftungen', 'Vereine', 'Start-ups', 'Unternehmensgruppen', 'International tätige Unternehmen mit Sitz in der Schweiz', 'Privatkundinnen und Privatkunden in Beratungsmandaten'],
    },
    services: {
      index: '02',
      title: 'Dienstleistungen',
      pun: 'Alles im [grünen|schwarzen] Bereich.',
      lead: 'Drei Bereiche. Klar abgegrenzt.',
      independence: 'Betreffen Revision und Buchführung dasselbe Unternehmen, klären wir vorab mit Ihnen, was die Unabhängigkeitsvorschriften zulassen.',
    },
    team: {
      index: '03',
      title: 'Team',
      pun: 'Köpfe, die [rechnen|mitdenken].',
      lead: 'Sie sprechen mit den Menschen, die Ihr Mandat betreuen.',
      body: 'Über den Juris Verbund haben wir Zugang zu qualifizierten Partnern, wenn ein Mandat zusätzliches Fachwissen verlangt.',
      stats: [
        { value: 3, label: 'qualifizierte Revisionsfachleute' },
        { value: 2, label: 'zugelassene Revisionsexperten' },
        { value: 80, suffix: '+', label: 'Jahre gemeinsame Prüfungserfahrung' },
      ],
      notice: 'Illustrative Platzhalterbilder. Die Fotos zeigen nicht die genannten Personen.',
    },
    jobs: {
      index: '04',
      title: 'Jobs',
      pun: 'Gesucht: Talent mit [Ball|Bilanz]gefühl.',
      none: 'Zurzeit sind keine Stellen offen.',
      open: 'Offene Stellen',
      spontaneous: 'Spontanbewerbungen sind jederzeit willkommen.',
      spontaneousBody: 'Erzählen Sie uns kurz, wer Sie sind und was Sie interessiert.',
      cta: 'Spontanbewerbung schreiben',
      mailSubject: 'Spontanbewerbung',
    },
    contact: {
      index: '05',
      title: 'Kontakt',
      pun: 'Wir [zählen auf Sie|rechnen mit Ihnen].',
      lead: ['Sprechen wir', 'miteinander.'],
      body: 'Rufen Sie an oder schreiben Sie uns. Wir melden uns persönlich.',
      phone: 'Telefon', email: 'E-Mail', address: 'Adresse',
      copy: 'Adresse kopieren', copied: 'Adresse kopiert', copyFail: 'Kopieren nicht möglich',
    },
  },

  en: {
    meta: {
      title: 'Interconsulta Audit AG – Independent audit services in Zurich',
      description: 'Interconsulta Audit AG: audit, business advisory and accounting in Zurich. A personal approach. A wider perspective.',
    },
    ui: {
      skip: 'Skip to content',
      homeLink: 'Interconsulta Audit AG, back to top',
      mainNav: 'Main navigation',
      menuOpen: 'Menu', menuClose: 'Close',
      menuLabel: 'Open menu', menuLabelClose: 'Close menu',
      langSwitch: 'Choose language', langDe: 'Deutsch', langEn: 'English',
      backToTop: 'Back to top',
      share: 'Share link', shareDone: 'Link copied', shareFail: 'Could not copy',
      prototype: 'Prototype · version 3 · not published',
      legal: 'Legal notice and privacy policy will follow before publication.',
      footerNav: 'Footer navigation',
      cursorOpen: 'Open', cursorClose: 'Close', cursorCall: 'Call', cursorWrite: 'Write', cursorGo: 'Go', cursorStamp: 'Stamp',
      localTime: 'Zurich',
    },
    nav: { home: 'Home', team: 'Team', portrait: 'About', services: 'Services', contact: 'Contact', jobs: 'Careers' },
    hero: {
      metaLeft: 'Audit · Advisory · Accounting',
      metaCenter: 'Since 1964',
      title: ['Checked [-top to bottom]', '[+to the bottom line.]'],
      positioning: 'Independent audit services in Zurich',
      sentence: 'In Zurich, the name Interconsulta has stood since 1964 for audits that begin with a conversation.',
      ctaPrimary: 'Arrange a conversation',
      ctaSecondary: 'Explore our services',
      stamp: {
        main: 'Audited',
        ring: 'Interconsulta Audit AG ★ Zurich ★ since 1964 ★',
        words: ['Checked', 'All square', 'Balanced', 'Signed off', 'Adds up', 'Audited'],
        hint: 'Stamp it yourself',
        locale: 'en-GB',
      },
      scroll: 'Scroll',
    },
    marquee: ['Audit & assurance', 'Business advisory', 'Accounting', 'A personal approach', 'A wider perspective', 'Zurich since 1964'],
    portrait: {
      index: '01',
      title: 'About',
      pun: 'The bottom line? [Numbers|People].',
      statement:
        'The Interconsulta name has accompanied Zurich businesses since 1964. Today, as an economically independent audit firm, we audit the financial statements of SMEs, foundations, associations, start-ups and corporate groups. Personal, precise and on equal terms.',
      figures: [
        { value: 1964, from: 1900, label: 'Roots in Zurich' },
        { value: 80, suffix: '+', label: 'Audit clients' },
        { text: '501691', label: 'RAB licence number' },
        { text: 'TREUHAND SUISSE', label: 'Member' },
      ],
      timelineLabel: 'Timeline',
      timeline: [
        { year: '1964', title: 'The roots', text: 'The story of Interconsulta begins in Zurich.' },
        { year: '2009', title: 'The licence', text: 'Licensed as an audit expert by the Federal Audit Oversight Authority (FAOA/RAB), No. 501691.' },
        { year: '2026', title: 'The separation', text: 'Since 1 January 2026, the fiduciary and audit businesses have been separated economically and organisationally.' },
        { year: 'Today', title: 'Independent', text: 'Interconsulta Audit AG continues to cooperate with Interconsulta Treuhand AG while remaining economically independent.' },
      ],
      clientsTitle: 'Who we audit',
      clients: ['SMEs', 'Foundations', 'Associations', 'Start-ups', 'Corporate groups', 'International businesses based in Switzerland', 'Private clients in advisory mandates'],
    },
    services: {
      index: '02',
      title: 'Services',
      pun: 'All [in the green|in the black].',
      lead: 'Three areas. Clearly separated.',
      independence: 'Where audit and bookkeeping concern the same company, we clarify with you in advance what the independence rules permit.',
    },
    team: {
      index: '03',
      title: 'Team',
      pun: 'Minds that [count|think ahead].',
      lead: 'You speak with the people who handle your mandate.',
      body: 'Through the Juris Verbund network we have access to qualified partners when a mandate calls for additional expertise.',
      stats: [
        { value: 3, label: 'qualified auditors' },
        { value: 2, label: 'licensed audit experts' },
        { value: 80, suffix: '+', label: 'years of combined audit experience' },
      ],
      notice: 'Illustrative placeholder images. The photos do not depict the named individuals.',
    },
    jobs: {
      index: '04',
      title: 'Careers',
      pun: 'Wanted: talent that [adds up|adds value].',
      none: 'There are currently no open positions.',
      open: 'Open positions',
      spontaneous: 'Unsolicited applications are always welcome.',
      spontaneousBody: 'Tell us briefly who you are and what interests you.',
      cta: 'Write an unsolicited application',
      mailSubject: 'Unsolicited application',
    },
    contact: {
      index: '05',
      title: 'Contact',
      pun: 'Let’s [crunch numbers|talk].',
      lead: ['Let’s talk', 'in person.'],
      body: 'Call us or write to us. We will get back to you personally.',
      phone: 'Phone', email: 'Email', address: 'Address',
      copy: 'Copy address', copied: 'Address copied', copyFail: 'Could not copy',
    },
  },
};
