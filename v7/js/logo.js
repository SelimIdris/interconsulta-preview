/* ==========================================================================
   Interconsulta – das Zeichen
   Zwei gleich grosse Kreise auf derselben Höhe: Kunde und Prüfer,
   auf Augenhöhe. Der Abstand der Mittelpunkte entspricht dem Radius
   (Vesica piscis, Verhältnis 1 : √3). Die gemeinsame Fläche bildet ein
   Auge: der prüfende Blick, der Weitblick. Inter = dazwischen.
   ========================================================================== */

// Geometrie: r = 12, Mittelpunkte (16|14) und (28|14), Schnittpunkte x = 22
const R = 12;
const H = (R * Math.sqrt(3)) / 2; // halbe Augenhöhe = 10.392
const top = (14 - H).toFixed(3);
const bot = (14 + H).toFixed(3);
export const EYE = `M22 ${top}A${R} ${R} 0 0 1 22 ${bot}A${R} ${R} 0 0 1 22 ${top}Z`;

/** Das Zeichen allein. */
export function mark(cls = '') {
  return `<svg class="mark ${cls}" viewBox="0 0 44 28" aria-hidden="true" focusable="false">
    <circle class="mark__c mark__c--l" cx="16" cy="14" r="${R}" pathLength="100"/>
    <circle class="mark__c mark__c--r" cx="28" cy="14" r="${R}" pathLength="100"/>
    <path class="mark__eye" d="${EYE}"/>
  </svg>`;
}

/** Zeichen und Wortmarke nebeneinander. */
export function lockup(cls = '') {
  return `<span class="lockup ${cls}">
    ${mark()}
    <span class="lockup__type">
      <span class="lockup__name">Interconsulta</span>
      <span class="lockup__suffix">Audit AG</span>
    </span>
  </span>`;
}
