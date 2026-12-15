/* ==========================================================================
   Interconsulta – das Zeichen (Version 9): «Unterm Strich»
   Die Buchstaben ic (Newsreader, als Form gezeichnet) über einem
   doppelten Strich. In der Buchhaltung steht der Doppelstrich unter der
   Schlusssumme: geprüft, vollständig, abgeschlossen.
   ========================================================================== */

export const VB = '0 0 1372 1865';
const INNER = '<g class="mark__type" transform="translate(0 1500) scale(1 -1)"><path transform="translate(-49 0)" d="M268 1202Q205 1202 168.5 1245.0Q132 1288 132 1341Q132 1394 168.5 1432.5Q205 1471 268 1471Q331 1471 365.5 1432.5Q400 1394 400 1341Q400 1288 365.5 1245.0Q331 1202 268 1202ZM376 1055V860V57L519 27V0H49V27L192 57V856Q181 863 159.0 877.0Q137 891 108.5 909.0Q80 927 49 946V964L372 1055Z"/><path transform="translate(464 0)" d="M599 1044Q695 1044 756.5 1024.0Q818 1004 847.0 971.0Q876 938 876 899Q876 868 863.5 845.0Q851 822 828.5 810.0Q806 798 774 798Q766 798 749.0 817.5Q732 837 707.5 865.5Q683 894 652.0 923.0Q621 952 586.0 971.5Q551 991 513 991Q440 991 384.0 949.0Q328 907 296.5 819.5Q265 732 265 595Q265 428 305.0 323.5Q345 219 423.0 171.0Q501 123 616 123Q696 123 770.0 156.5Q844 190 893 258L908 247Q849 148 788.5 89.5Q728 31 662.0 5.5Q596 -20 518 -20Q393 -20 292.5 38.5Q192 97 133.5 211.5Q75 326 75 494Q75 614 114.0 714.5Q153 815 224.0 889.0Q295 963 390.5 1003.5Q486 1044 599 1044Z"/></g><rect class="mark__rule mark__rule--1" x="0" y="1675" width="1372" height="62"/><rect class="mark__rule mark__rule--2" x="0" y="1803" width="1372" height="62"/>';

/** Das Zeichen allein. */
export function mark(cls = '') {
  return `<svg class="mark ${cls}" viewBox="${VB}" aria-hidden="true" focusable="false">${INNER}</svg>`;
}

/** Kleine Bilder für die drei Gedanken (Linien in einem 120 × 80 Feld). */
export function idea(kind) {
  const art = {
    total: `
      <rect class="idea__line" x="38" y="8" width="70" height="3"/>
      <rect class="idea__line" x="58" y="22" width="50" height="3"/>
      <rect class="idea__line" x="48" y="36" width="60" height="3"/>
      <rect class="idea__rule" x="12" y="56" width="96" height="3.4"/>
      <rect class="idea__rule" x="12" y="64" width="96" height="3.4"/>`,
    equal: `
      <rect class="idea__rule" x="12" y="30" width="96" height="3.4"/>
      <rect class="idea__rule" x="12" y="46" width="96" height="3.4"/>
      <rect class="idea__tick" x="10" y="22" width="1.6" height="34"/>
      <rect class="idea__tick" x="108.4" y="22" width="1.6" height="34"/>`,
    small: `<svg x="36" y="2" width="48" height="66" viewBox="${VB}">${INNER}</svg>`,
  }[kind];
  return `<svg class="idea idea--${kind}" viewBox="0 0 120 72" aria-hidden="true" focusable="false">${art}</svg>`;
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
