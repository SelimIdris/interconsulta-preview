/* ==========================================================================
   Interconsulta – das Zeichen (Version 8)
   Zwei gleich grosse Kreise auf derselben Höhe: Kunde und Prüfer,
   auf Augenhöhe. Der Abstand der Mittelpunkte entspricht dem Radius
   (Vesica piscis). Die gemeinsame Form ist ein Auge, in seiner Mitte
   ein kupferner Punkt: der prüfende Blick. Auf den Punkt.
   ========================================================================== */

const R = 12;
const H = (R * Math.sqrt(3)) / 2;
const top = (14 - H).toFixed(3);
const bot = (14 + H).toFixed(3);
/** Umriss des Auges (Schnittfläche der beiden Kreise). */
export const EYE = `M22 ${top}A${R} ${R} 0 0 1 22 ${bot}A${R} ${R} 0 0 1 22 ${top}Z`;
export const DOT_R = 1.75;

const circles = `
    <circle class="mark__c mark__c--l" cx="16" cy="14" r="${R}" pathLength="100"/>
    <circle class="mark__c mark__c--r" cx="28" cy="14" r="${R}" pathLength="100"/>`;

/** Das Zeichen allein. guides: feine Konstruktionslinien (nur gross). */
export function mark(cls = '', { guides = false } = {}) {
  const g = guides
    ? `<g class="mark__guides">
        <line x1="-7" y1="14" x2="51" y2="14"/>
        <line x1="22" y1="-3" x2="22" y2="31"/>
        <circle cx="16" cy="14" r="0.32"/><circle cx="28" cy="14" r="0.32"/>
      </g>`
    : '';
  return `<svg class="mark ${cls}" viewBox="0 0 44 28" aria-hidden="true" focusable="false">${g}${circles}
    <circle class="mark__dot" cx="22" cy="14" r="${DOT_R}"/>
  </svg>`;
}

/** Varianten für die drei Gedanken. */
export function idea(kind) {
  const inner = {
    level: `<line class="idea__axis" x1="-4" y1="14" x2="48" y2="14"/>`,
    view: `<path class="idea__eye" d="${EYE}" pathLength="100"/>`,
    point: `<circle class="mark__dot" cx="22" cy="14" r="${DOT_R}"/>`,
  }[kind];
  return `<svg class="idea idea--${kind}" viewBox="-4 0 52 28" aria-hidden="true" focusable="false">${circles}${inner}</svg>`;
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
