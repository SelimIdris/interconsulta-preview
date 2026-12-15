/* Interconsulta – «Der Haken». Ein Zeichen, gezeichnet wie mit der Feder:
   kurzer, steiler Abstrich (genau hinschauen), dreimal so langer Aufstrich
   (Weitblick). Form: kalligrafische Kontur; Zeichnen über eine Maske. */
export const VB = '0 0 92.75 96.6';
export const D = 'M0 59 L1.16 60.45 L1.67 61.15 L2.18 61.86 L2.68 62.57 L3.18 63.3 L3.68 64.03 L4.18 64.76 L4.67 65.51 L5.17 66.26 L5.66 67.02 L6.15 67.78 L6.64 68.55 L7.13 69.33 L7.61 70.12 L8.1 70.91 L8.59 71.7 L9.07 72.51 L9.55 73.32 L10.03 74.13 L10.52 74.96 L11 75.78 L11.48 76.62 L11.95 77.46 L12.43 78.31 L12.91 79.16 L13.38 80.02 L13.86 80.89 L14.34 81.76 L14.81 82.63 L15.28 83.52 L15.76 84.41 L16.23 85.3 L16.7 86.21 L17.17 87.12 L17.64 88.03 L22.01 96.6 L28.39 86.83 L29.97 84.43 L31.57 82.03 L33.17 79.63 L34.8 77.22 L36.44 74.81 L38.09 72.39 L39.77 69.97 L41.45 67.54 L43.15 65.11 L44.87 62.68 L46.6 60.24 L48.35 57.79 L50.11 55.34 L51.89 52.89 L53.69 50.43 L55.5 47.97 L57.32 45.51 L59.16 43.04 L61.01 40.56 L62.88 38.08 L64.77 35.6 L66.67 33.11 L68.58 30.61 L70.51 28.11 L72.45 25.61 L74.41 23.1 L76.38 20.58 L78.37 18.06 L80.37 15.53 L82.38 13 L84.4 10.46 L86.44 7.91 L88.48 5.35 L90.53 2.78 L92.75 0.34 L92.38 0 L90.16 2.44 L87.81 4.75 L85.49 7.06 L83.19 9.38 L80.91 11.7 L78.64 14.02 L76.4 16.35 L74.17 18.67 L71.96 20.99 L69.77 23.31 L67.59 25.63 L65.43 27.95 L63.29 30.26 L61.16 32.58 L59.04 34.89 L56.95 37.21 L54.87 39.52 L52.8 41.83 L50.75 44.14 L48.72 46.45 L46.7 48.75 L44.7 51.05 L42.71 53.36 L40.74 55.66 L38.79 57.95 L36.84 60.25 L34.92 62.55 L33.01 64.84 L31.12 67.13 L29.24 69.42 L27.37 71.71 L25.53 73.99 L23.69 76.28 L22.6 77.65 L22.53 77.56 L21.9 76.75 L21.26 75.95 L20.63 75.16 L19.99 74.37 L19.36 73.59 L18.72 72.81 L18.09 72.04 L17.46 71.27 L16.83 70.52 L16.2 69.77 L15.57 69.02 L14.94 68.28 L14.31 67.55 L13.69 66.82 L13.06 66.1 L12.44 65.38 L11.82 64.67 L11.19 63.97 L10.57 63.27 L9.96 62.58 L9.34 61.89 L8.72 61.21 L8.11 60.53 L7.5 59.86 L6.89 59.19 L6.28 58.53 L5.67 57.88 L5.07 57.22 L5.25 57.49Z';
export const CL = 'M2.56 58.17 Q12.56 70.17 22.56 86.17 Q52.56 44.17 92.56 0.17';
let n = 0;
/* tick(cls, draw): draw=true -> startet ungezeichnet, Klasse .is-drawn zeichnet. */
export function tick(cls = '', draw = false, label = '') {
  const id = 'ic-t' + (++n) + Math.random().toString(36).slice(2, 6);
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true" focusable="false"';
  return `<svg class="tick ${cls}${draw ? ' tick--draw' : ''}" viewBox="${VB}" ${a11y}><defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="140" height="140"><path class="tick__pen" d="${CL}" pathLength="1" fill="none" stroke="#fff" stroke-width="22" stroke-linejoin="miter" stroke-miterlimit="10"/></mask></defs><path class="tick__ink" d="${D}" mask="url(#${id})"/></svg>`;
}
/* Statische Variante ohne Maske (Favicon, Export). */
export function tickStatic(cls = '', fill = 'currentColor') {
  return `<svg class="tick ${cls}" viewBox="${VB}" aria-hidden="true" focusable="false"><path d="${D}" fill="${fill}"/></svg>`;
}
export const GEO = { S: [2.56, 58.17], V: [22.56, 86.17], E: [92.56, 0.17] };
