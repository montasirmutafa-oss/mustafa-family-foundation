// Appliqué motifs, drawn on a 120 x 120 grid. Each piece is a patch of cloth
// with a running stitch just inside its edge.
const piece = (d, fill, thread = 'forest') =>
  `<path class="p f-${fill}" d="${d}"/><path class="s t-${thread}" d="${d}"/>`;
const line = (d, thread) => `<path class="s l t-${thread}" d="${d}"/>`;
const ring = (n, cx, cy, d) =>
  Array.from({ length: n }, (_, i) => `<g transform="rotate(${(i * 360) / n} ${cx} ${cy})">${d}</g>`).join('');

const art = {
  education:
    piece('M60 40C48 29 28 27 12 33V91C28 85 48 87 60 98C72 87 92 85 108 91V33C92 27 72 29 60 40Z', 'red', 'gold') +
    piece('M60 34C48 23 30 21 17 26V82C30 77 48 79 60 90Z', 'white', 'red') +
    piece('M60 34C72 23 90 21 103 26V82C90 77 72 79 60 90Z', 'white', 'red') +
    line('M27 40Q40 37 51 44M27 52Q40 49 51 56M27 64Q40 61 51 68', 'forest') +
    line('M93 40Q80 37 69 44M93 52Q80 49 69 56M93 64Q80 61 69 68', 'forest'),
  food:
    piece('M24 62C28 42 44 32 60 32S92 42 96 62Z', 'white', 'forest') +
    line('M44 50l5-3M58 42l5 2M72 50l5-2M56 55l6-1M35 57l4-3M82 57l5 1', 'red') +
    piece('M14 62H106C103 88 84 102 60 102S17 88 14 62Z', 'gold', 'red') +
    line('M28 76Q60 86 92 76', 'red') +
    line('M44 24q-5-6 0-12M60 22q-5-6 0-12M76 24q-5-6 0-12', 'white'),
  winter:
    piece('M20 20H100V94H20Z', 'red', 'gold') +
    piece('M60 28L88 57L60 86L32 57Z', 'white', 'forest') +
    piece('M60 43L74 57L60 71L46 57Z', 'gold', 'red') +
    line('M27 34L36 27M27 80L36 87M93 34L84 27M93 80L84 87', 'white') +
    line('M24 100V110M34 100V110M44 100V110M54 100V110M66 100V110M76 100V110M86 100V110M96 100V110', 'gold'),
  healthcare:
    ring(8, 60, 60, piece('M60 48C46 34 48 18 60 9C72 18 74 34 60 48Z', 'white', 'red')) +
    piece('M60 36A24 24 0 1 1 59.9 36Z', 'gold', 'red') +
    '<path class="f-forest" d="M55 46H65V55H74V65H65V74H55V65H46V55H55Z"/>',
  humanitarian:
    piece('M60 14V54H90C88 34 76 20 60 14Z', 'red', 'gold') +
    line('M56 12V56', 'white') +
    piece('M30 74C30 48 74 48 74 74Z', 'white', 'red') +
    line('M42 70V60M52 70V56M62 70V60', 'forest') +
    piece('M6 62C22 78 94 80 114 58C110 86 90 95 60 95S14 88 6 62Z', 'gold', 'red') +
    line('M8 104q8-6 16 0t16 0t16 0t16 0t16 0t16 0M20 113q8-6 16 0t16 0t16 0t16 0t16 0', 'white'),
  community:
    piece('M60 30C44 14 24 18 10 40L18 44C28 30 42 26 56 38Z', 'red', 'gold') +
    piece('M52 46H72V98H52Z', 'white', 'forest') +
    piece('M46 32H78V46H46Z', 'white', 'red') +
    piece('M72 56H90C98 56 101 62 101 71H89C89 68 87 67 84 67H72Z', 'white', 'red') +
    piece('M95 78C100 85 102 88 102 91A7 7 0 0 1 88 91C88 88 90 85 95 78Z', 'blue', 'white') +
    piece('M36 98H92V108H36Z', 'red', 'gold'),
  law:
    piece('M56 16H64V100H56Z', 'white', 'red') +
    piece('M60 8A8 8 0 1 1 59.9 8Z', 'gold', 'red') +
    piece('M12 30C30 24 44 32 60 26C76 32 90 24 108 30L106 38C90 33 76 40 60 35C44 40 30 33 14 38Z', 'red', 'gold') +
    line('M24 38L12 68M24 38L36 68M96 38L84 68M96 38L108 68', 'white') +
    piece('M6 68H42C41 80 34 86 24 86S7 80 6 68Z', 'gold', 'red') +
    piece('M78 68H114C113 80 106 86 96 86S79 80 78 68Z', 'gold', 'red') +
    piece('M34 100H86V110H34Z', 'red', 'gold'),
  // A family at home, under a curved Bengali roof.
  home:
    piece('M20 48H100V108H20Z', 'white', 'red') +
    piece('M4 54C28 44 46 26 60 8C74 26 92 44 116 54C96 49 78 47 60 47S24 49 4 54Z', 'red', 'gold') +
    piece('M30 106C29 86 32 76 42 76S55 86 54 106Z', 'forest', 'gold') +
    piece('M42 57A8.5 8.5 0 1 1 41.9 57Z', 'gold', 'red') +
    piece('M66 106C65 88 66 78 64 68C64 54 90 54 90 68C89 78 92 88 91 106Z', 'red', 'gold') +
    piece('M77.500 60A7.500 7.500 0 1 1 77.400 60Z', 'gold', 'red') +
    piece('M50 106C50 95 53 90 60 90S70 95 70 106Z', 'blue', 'white') +
    piece('M60 75.500A7 7 0 1 1 59.900 75.500Z', 'gold', 'red'),
  // Two kalka, the paisley sewn on wedding cloth.
  two: ['', 'translate(120 0) scale(-1 1)'].map((m, i) => `<g transform="${m}">` +
    piece('M57 101C31 96 8 78 8 50C8 28 23 14 39 14C52 14 59 24 56 33C53 41 44 39 43 46C42 56 57 62 57 101Z', i ? 'white' : 'gold', i ? 'red' : 'red') +
    piece('M46 82C29 75 18 64 18 49C18 35 27 25 37 24C32 34 31 41 33 49C35 59 45 64 46 82Z', i ? 'gold' : 'white', 'red') +
    line('M28 30L33 34M24 39L30 41M23 49L30 49M26 59L32 56M33 68L37 63', 'red') + '</g>').join(''),
  world: '<path d="M60 4A56 56 0 1 1 59.9 4Z" style="fill:none"/>',
  // One petal for each of the 23 years being celebrated.
  lotus:
    ring(23, 60, 60, piece('M60 30C54 20 55 9 60 3C65 9 66 20 60 30Z', 'red', 'gold')) +
    ring(12, 60, 60, piece('M60 44C51 34 53 23 60 17C67 23 69 34 60 44Z', 'white', 'red')) +
    piece('M60 43A17 17 0 1 1 59.9 43Z', 'gold', 'red'),
};

export const M_PATH =
  'M0 669L138 0H149L334 358L387 483L444 355L622 0H632L775 669H676L588 263L553 355L390 669H384L224 355L181 263L101 669Z';
export const mark = (cls = 'mark') =>
  `<svg class="${cls}" viewBox="0 0 775 669" aria-hidden="true"><path d="${M_PATH}"/></svg>`;
export const motif = (name, attrs = '') =>
  `<svg class="motif" viewBox="0 0 120 120" aria-hidden="true" data-seed ${attrs}>${art[name]}</svg>`;
