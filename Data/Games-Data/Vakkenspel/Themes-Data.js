const THEME_BANK = Object.freeze([
  Object.freeze({
    id: 'default',
    code: '.',
    label: 'Standaard',
    swatch: '#F8FCFD',
    wallColor: '#164354',
    defaultColors: Object.freeze(['#F8FCFD', '#164354', '#CFEAF3']),
    matchingHue: 'default',
    folder: null,
    tileVariants: 1
  }),
  // 5 simpele ondergronden
  Object.freeze({
    id: 'meadow',
    code: 'M',
    label: 'Weide',
    swatch: '#D9F0D8',
    wallColor: '#6B4224',
    defaultColors: Object.freeze(['#DDF2DC', '#8CC98A', '#F8FCFD']),
    defaultBlockColors: Object.freeze(['#A87246', '#6B4224', '#CCA074']),
    matchingHue: 'default',
    folder: 'meadow',
    tileVariants: 5
  }),
  Object.freeze({
    id: 'meadow-v',
    code: 'm',
    label: 'Weide (hout verticaal)',
    swatch: '#D9F0D8',
    wallColor: '#6B4224',
    defaultColors: Object.freeze(['#DDF2DC', '#8CC98A', '#F8FCFD']),
    defaultBlockColors: Object.freeze(['#A87246', '#6B4224', '#CCA074']),
    matchingHue: 'default',
    folder: 'meadow',
    blockFile: 'block-v.svg',
    blockOnly: true,
    tileVariants: 5
  }),
  Object.freeze({
    id: 'winter',
    code: 'W',
    label: 'Winter',
    swatch: '#E1F4FC',
    wallColor: '#3B82A6',
    defaultColors: Object.freeze(['#E6F6FD', '#A6DCF4', '#FFFFFF']),
    defaultBlockColors: Object.freeze(['#77C4E8', '#35799E', '#B5E5FA']),
    matchingHue: 'winter',
    folder: 'winter',
    tileVariants: 5
  }),
  Object.freeze({
    id: 'desert',
    code: 'D',
    label: 'Woestijn',
    swatch: '#FBEBD2',
    wallColor: '#A67C46',
    defaultColors: Object.freeze(['#FBEBD2', '#E3C496', '#FFF6E8']),
    defaultBlockColors: Object.freeze(['#D4AE75', '#A67C46', '#EED4A6']),
    matchingHue: 'desert',
    folder: 'desert',
    tileVariants: 5
  }),
  Object.freeze({
    id: 'magic',
    code: 'P',
    label: 'Toverland',
    swatch: '#EFE4FA',
    wallColor: '#361A54',
    defaultColors: Object.freeze(['#F2E8FC', '#C9A8F0', '#FFFFFF']),
    defaultBlockColors: Object.freeze(['#643799', '#361A54', '#B68CEB']),
    matchingHue: 'magic',
    folder: 'magic',
    tileVariants: 5
  }),
  Object.freeze({
    id: 'night',
    code: 'N',
    label: 'Nacht',
    swatch: '#D8E5F7',
    wallColor: '#1F3A5F',
    defaultColors: Object.freeze(['#DCE8F8', '#9BB9E3', '#FFFFFF']),
    defaultBlockColors: Object.freeze(['#243C5E', '#132238', '#5378A8']),
    matchingHue: 'night',
    folder: 'night',
    tileVariants: 5
  }),
  // 5 naadloze tegelvloeren
  Object.freeze({
    id: 'castle',
    code: 'C',
    label: 'Kasteeltegels',
    swatch: '#CFD9E3',
    wallColor: '#475569',
    defaultColors: Object.freeze(['#CFD9E3', '#98A8BA', '#ECEFF4']),
    defaultBlockColors: Object.freeze(['#6B7C93', '#3E4B5E', '#A3B2C6']),
    matchingHue: 'castle',
    folder: 'castle',
    tileVariants: 5
  }),
  Object.freeze({
    id: 'honeycomb',
    code: 'H',
    label: 'Honingraat-tegels',
    swatch: '#FAF4E4',
    wallColor: '#B59B65',
    defaultColors: Object.freeze(['#FAF4E4', '#E0CFA9', '#FDF9EE']),
    matchingHue: 'desert',
    folder: 'honeycomb',
    tileOnly: true,
    tileVariants: 5
  }),
  Object.freeze({
    id: 'arches',
    code: 'B',
    label: 'Mint boogtegels',
    swatch: '#EAF8F2',
    wallColor: '#4E8F79',
    defaultColors: Object.freeze(['#EAF8F2', '#BCE2D4', '#F3FCF8']),
    matchingHue: 'default',
    folder: 'arches',
    tileOnly: true,
    tileVariants: 5
  }),
  Object.freeze({
    id: 'sandstone',
    code: 'Z',
    label: 'Zandsteen-ruiten',
    swatch: '#F4DC9F',
    wallColor: '#A67C46',
    defaultColors: Object.freeze(['#F4DC9F', '#CFA95B', '#F9E8BA']),
    matchingHue: 'desert',
    folder: 'sandstone',
    tileOnly: true,
    tileVariants: 5
  }),
  Object.freeze({
    id: 'checker',
    code: 'R',
    label: 'Schaakbord-tegels',
    swatch: '#B5DFEE',
    wallColor: '#164354',
    defaultColors: Object.freeze(['#B5DFEE', '#93C7DA', '#F5FBFD']),
    matchingHue: 'default',
    folder: 'checker',
    tileOnly: true,
    tileVariants: 5
  }),
  // 3 loopbare houten vloeren (licht, distinct van de donkere houten muren)
  Object.freeze({
    id: 'wood-h',
    code: 'L',
    label: 'Houten vloer (horizontaal)',
    swatch: '#F5E7D3',
    wallColor: '#8C6239',
    defaultColors: Object.freeze(['#F5E7D3', '#DEC7A8', '#FCF5EA']),
    matchingHue: 'desert',
    folder: 'wood-h',
    tileOnly: true,
    tileVariants: 5
  }),
  Object.freeze({
    id: 'wood-v',
    code: 'V',
    label: 'Houten vloer (verticaal)',
    swatch: '#F5E7D3',
    wallColor: '#8C6239',
    defaultColors: Object.freeze(['#F5E7D3', '#DEC7A8', '#FCF5EA']),
    matchingHue: 'desert',
    folder: 'wood-v',
    tileOnly: true,
    tileVariants: 5
  }),
  Object.freeze({
    id: 'parquet',
    code: 'K',
    label: 'Parketvloer',
    swatch: '#F2DFC4',
    wallColor: '#8C6239',
    defaultColors: Object.freeze(['#F2DFC4', '#D8BC98', '#FAF0E0']),
    matchingHue: 'desert',
    folder: 'parquet',
    tileOnly: true,
    tileVariants: 5
  }),
  // 5 extra muurtypes met elk 5 afwisselende varianten
  Object.freeze({
    id: 'cobble',
    code: 'Q',
    label: 'Kasseienmuur',
    swatch: '#7D8A94',
    wallColor: '#3F4B54',
    defaultColors: Object.freeze(['#7D8A94', '#3F4B54', '#B4C0C9']),
    defaultBlockColors: Object.freeze(['#7D8A94', '#3F4B54', '#B4C0C9']),
    matchingHue: 'castle',
    folder: 'cobble',
    blockOnly: true,
    blockVariants: 5,
    tileVariants: 1
  }),
  Object.freeze({
    id: 'brick',
    code: 'T',
    label: 'Baksteenmuur',
    swatch: '#B85D48',
    wallColor: '#6E3224',
    defaultColors: Object.freeze(['#B85D48', '#6E3224', '#DC8D78']),
    defaultBlockColors: Object.freeze(['#B85D48', '#6E3224', '#DC8D78']),
    matchingHue: 'desert',
    folder: 'brick',
    blockOnly: true,
    blockVariants: 5,
    tileVariants: 1
  }),
  Object.freeze({
    id: 'mossstone',
    code: 'O',
    label: 'Bemoste stenen',
    swatch: '#6E7F78',
    wallColor: '#384742',
    defaultColors: Object.freeze(['#6E7F78', '#384742', '#9BB0A6']),
    defaultBlockColors: Object.freeze(['#6E7F78', '#384742', '#9BB0A6']),
    matchingHue: 'default',
    folder: 'mossstone',
    blockOnly: true,
    blockVariants: 5,
    tileVariants: 1
  }),
  Object.freeze({
    id: 'hedge',
    code: 'J',
    label: 'Heg',
    swatch: '#3F7D4C',
    wallColor: '#244F2E',
    defaultColors: Object.freeze(['#3F7D4C', '#244F2E', '#76B87E']),
    defaultBlockColors: Object.freeze(['#3F7D4C', '#244F2E', '#76B87E']),
    matchingHue: 'default',
    folder: 'hedge',
    blockOnly: true,
    blockVariants: 5,
    tileVariants: 1
  }),
  Object.freeze({
    id: 'obsidian',
    code: 'X',
    label: 'Kristalrots',
    swatch: '#3D4A5D',
    wallColor: '#1F2836',
    defaultColors: Object.freeze(['#3D4A5D', '#1F2836', '#7A94B3']),
    defaultBlockColors: Object.freeze(['#3D4A5D', '#1F2836', '#7A94B3']),
    matchingHue: 'night',
    folder: 'obsidian',
    blockOnly: true,
    blockVariants: 5,
    tileVariants: 1
  })
]);

function hexToRgb(hex) {
  const clean = String(hex || '').replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return { r: 207, g: 217, b: 227 };
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16)
  };
}

function rgbToHex(r, g, b) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return `#${[clamp(r), clamp(g), clamp(b)].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
}

function mixHex(hexA, hexB, ratio) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  return rgbToHex(
    a.r + (b.r - a.r) * ratio,
    a.g + (b.g - a.g) * ratio,
    a.b + (b.b - a.b) * ratio
  );
}

function deriveTileColors(baseHex, isBlock = false) {
  const base = /^#[0-9a-fA-F]{6}$/.test(String(baseHex || '')) ? baseHex.toUpperCase() : '#CFD9E3';
  const dark = mixHex(base, '#162430', isBlock ? 0.42 : 0.28);
  const light = mixHex(base, '#FFFFFF', isBlock ? 0.34 : 0.48);
  return [base, dark, light];
}

function normalizeCustomTileColors(rawEntry, isBlock = false) {
  if (!rawEntry) return null;
  if (typeof rawEntry === 'string') return deriveTileColors(rawEntry, isBlock);
  if (Array.isArray(rawEntry) && rawEntry.length >= 1) {
    const derived = deriveTileColors(rawEntry[0], isBlock);
    return [
      rawEntry[0] || derived[0],
      rawEntry[1] || derived[1],
      rawEntry[2] || derived[2]
    ];
  }
  return null;
}

function buildThemeTileSvg(folder, variantIdx, colors) {
  const [base, dark, light] = colors;
  const mid = mixHex(base, dark, 0.25);

  if (folder === 'meadow') {
    const details = [
      `<path d="M22 34 Q24 25 20 20 M25 34 Q28 26 30 22 M72 78 Q74 69 70 64 M75 78 Q78 70 80 66" fill="none" stroke="${dark}" stroke-width="3" stroke-linecap="round"/><circle cx="76" cy="26" r="3" fill="${light}" opacity="0.85"/>`,
      `<path d="M64 30 Q66 21 62 16 M67 30 Q70 22 72 18 M26 80 Q28 71 24 66 M29 80 Q32 72 34 68" fill="none" stroke="${dark}" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="28" r="3" fill="${light}" opacity="0.85"/>`,
      `<path d="M46 60 Q48 51 44 46 M49 60 Q52 52 54 48" fill="none" stroke="${dark}" stroke-width="3" stroke-linecap="round"/><circle cx="26" cy="74" r="3" fill="${light}" opacity="0.85"/>`,
      `<path d="M74 44 Q76 35 72 30 M77 44 Q80 36 82 32 M22 62 Q24 53 20 48 M25 62 Q28 54 30 50" fill="none" stroke="${dark}" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="24" r="2.8" fill="${light}" opacity="0.85"/>`,
      `<path d="M34 32 Q36 23 32 18 M37 32 Q40 24 42 20" fill="none" stroke="${dark}" stroke-width="3" stroke-linecap="round"/><circle cx="70" cy="68" r="2.8" fill="${light}" opacity="0.85"/>`
    ];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${base}"/>${details[variantIdx - 1]}</svg>`;
  }

  if (folder === 'winter') {
    const details = [
      `<path d="M24 26 L36 26 M30 20 L30 32 M26 22 L34 30 M34 22 L26 30 M68 70 L78 70 M73 65 L73 75" stroke="${dark}" stroke-width="2.2" stroke-linecap="round"/><circle cx="74" cy="28" r="3.2" fill="${light}" opacity="0.9"/>`,
      `<path d="M64 28 L76 28 M70 22 L70 34 M66 24 L74 32 M74 24 L66 32 M22 72 L32 72 M27 67 L27 77" stroke="${dark}" stroke-width="2.2" stroke-linecap="round"/><circle cx="26" cy="26" r="3" fill="${light}" opacity="0.9"/>`,
      `<path d="M44 54 L56 54 M50 48 L50 60 M46 50 L54 58 M54 50 L46 58" stroke="${dark}" stroke-width="2.2" stroke-linecap="round"/><circle cx="78" cy="26" r="3" fill="${light}" opacity="0.9"/>`,
      `<path d="M24 68 L36 68 M30 62 L30 74 M26 64 L34 72 M34 64 L26 72 M66 32 L76 32 M71 27 L71 37" stroke="${dark}" stroke-width="2.2" stroke-linecap="round"/><circle cx="34" cy="24" r="3" fill="${light}" opacity="0.9"/>`,
      `<path d="M48 26 L58 26 M53 21 L53 31" stroke="${dark}" stroke-width="2.2" stroke-linecap="round"/><circle cx="24" cy="64" r="3.2" fill="${light}" opacity="0.9"/>`
    ];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${base}"/>${details[variantIdx - 1]}</svg>`;
  }

  if (folder === 'desert') {
    const details = [
      `<circle cx="24" cy="28" r="2.2" fill="${dark}" opacity="0.7"/><circle cx="74" cy="22" r="1.8" fill="${dark}" opacity="0.6"/><circle cx="68" cy="72" r="2.4" fill="${dark}" opacity="0.7"/>`,
      `<circle cx="68" cy="28" r="2.2" fill="${dark}" opacity="0.7"/><circle cx="24" cy="64" r="2.4" fill="${dark}" opacity="0.65"/><circle cx="76" cy="76" r="1.8" fill="${dark}" opacity="0.6"/>`,
      `<circle cx="50" cy="46" r="2.2" fill="${dark}" opacity="0.65"/><circle cx="22" cy="30" r="1.8" fill="${dark}" opacity="0.55"/><circle cx="78" cy="66" r="2.2" fill="${dark}" opacity="0.7"/>`,
      `<circle cx="32" cy="70" r="2.4" fill="${dark}" opacity="0.7"/><circle cx="74" cy="34" r="2" fill="${dark}" opacity="0.65"/><circle cx="20" cy="20" r="2" fill="${dark}" opacity="0.55"/>`,
      `<circle cx="44" cy="24" r="2" fill="${dark}" opacity="0.65"/><circle cx="72" cy="58" r="2.2" fill="${dark}" opacity="0.6"/><circle cx="26" cy="80" r="1.8" fill="${dark}" opacity="0.55"/>`
    ];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${base}"/>${details[variantIdx - 1]}</svg>`;
  }

  if (folder === 'magic') {
    const details = [
      `<path d="M26 22 L28 28 L34 30 L28 32 L26 38 L24 32 L18 30 L24 28 Z M74 64 L75.5 68.5 L80 70 L75.5 71.5 L74 76 L72.5 71.5 L68 70 L72.5 68.5 Z" fill="${dark}" opacity="0.85"/><circle cx="72" cy="26" r="2.8" fill="${light}" opacity="0.9"/>`,
      `<path d="M72 20 L74 26 L80 28 L74 30 L72 36 L70 30 L64 28 L70 26 Z M26 66 L27.5 70.5 L32 72 L27.5 73.5 L26 78 L24.5 73.5 L20 72 L24.5 70.5 Z" fill="${dark}" opacity="0.85"/><circle cx="28" cy="28" r="2.8" fill="${light}" opacity="0.9"/>`,
      `<path d="M50 42 L52 48 L58 50 L52 52 L50 58 L48 52 L42 50 L48 48 Z" fill="${dark}" opacity="0.85"/><circle cx="24" cy="24" r="2.6" fill="${light}" opacity="0.9"/>`,
      `<path d="M30 62 L32 68 L38 70 L32 72 L30 78 L28 72 L22 70 L28 68 Z M70 24 L71.5 28.5 L76 30 L71.5 31.5 L70 36 L68.5 31.5 L64 30 L68.5 28.5 Z" fill="${dark}" opacity="0.85"/><circle cx="74" cy="70" r="2.8" fill="${light}" opacity="0.9"/>`,
      `<path d="M46 22 L47.5 26.5 L52 28 L47.5 29.5 L46 34 L44.5 29.5 L40 28 L44.5 26.5 Z" fill="${dark}" opacity="0.85"/><circle cx="24" cy="68" r="2.8" fill="${light}" opacity="0.9"/>`
    ];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${base}"/>${details[variantIdx - 1]}</svg>`;
  }

  if (folder === 'night') {
    const details = [
      `<circle cx="26" cy="28" r="2.8" fill="${dark}"/><circle cx="74" cy="24" r="2.2" fill="${light}" opacity="0.9"/><circle cx="70" cy="74" r="3" fill="${dark}"/>`,
      `<circle cx="70" cy="28" r="2.8" fill="${dark}"/><circle cx="24" cy="24" r="2.2" fill="${light}" opacity="0.9"/><circle cx="28" cy="74" r="3" fill="${dark}"/>`,
      `<circle cx="46" cy="26" r="2.6" fill="${dark}"/><circle cx="76" cy="52" r="2.2" fill="${light}" opacity="0.9"/><circle cx="26" cy="60" r="2.8" fill="${dark}"/>`,
      `<circle cx="30" cy="34" r="2.4" fill="${light}" opacity="0.9"/><circle cx="72" cy="30" r="2.8" fill="${dark}"/><circle cx="52" cy="72" r="2.8" fill="${dark}"/>`,
      `<circle cx="60" cy="22" r="2.2" fill="${light}" opacity="0.9"/><circle cx="26" cy="48" r="2.6" fill="${dark}"/><circle cx="72" cy="64" r="2.4" fill="${dark}"/>`
    ];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${base}"/>${details[variantIdx - 1]}</svg>`;
  }

  if (folder === 'castle') {
    const accents = [
      `<rect x="26" y="1" width="48" height="48" fill="${light}" opacity="0.55"/><rect x="34" y="10" width="22" height="7" rx="3.5" fill="${light}" opacity="0.7"/>`,
      `<rect x="51" y="51" width="48" height="48" fill="${light}" opacity="0.55"/><rect x="59" y="60" width="20" height="7" rx="3.5" fill="${light}" opacity="0.65"/>`,
      `<rect x="1" y="51" width="48" height="48" fill="${mid}" opacity="0.45"/>`,
      `<rect x="26" y="1" width="48" height="48" fill="${mid}" opacity="0.4"/><rect x="10" y="62" width="18" height="7" rx="3.5" fill="${light}" opacity="0.65"/>`,
      ``
    ];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${base}"/>${accents[variantIdx - 1]}<path d="M0 1 H100 M0 99 H100 M0 50 H100 M25 0 V50 M75 0 V50 M50 50 V100 M1 50 V100 M99 50 V100" stroke="${dark}" stroke-width="2"/></svg>`;
  }

  if (folder === 'honeycomb') {
    const accents = [
      `<polygon points="33,0 67,0 83,25 67,50 33,50 17,25" fill="${mid}" opacity="0.45"/><polygon points="33,50 67,50 83,75 67,100 33,100 17,75" fill="${light}" opacity="0.7"/>`,
      `<polygon points="33,50 67,50 83,75 67,100 33,100 17,75" fill="${mid}" opacity="0.45"/><polygon points="0,25 17,25 33,50 17,75 0,75" fill="${light}" opacity="0.7"/><polygon points="100,25 83,25 67,50 83,75 100,75" fill="${light}" opacity="0.7"/>`,
      `<polygon points="33,0 67,0 83,25 67,50 33,50 17,25" fill="${light}" opacity="0.7"/>`,
      `<polygon points="39,9 61,9 72,25 61,41 39,41 28,25" fill="none" stroke="${light}" stroke-width="1.8" opacity="0.8"/>`,
      `<polygon points="39,59 61,59 72,75 61,91 39,91 28,75" fill="none" stroke="${dark}" stroke-width="1.6" opacity="0.45"/>`
    ];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${base}"/>${accents[variantIdx - 1]}<path d="M33 0 H67 L83 25 L67 50 H33 L17 25 Z M33 50 H67 L83 75 L67 100 H33 L17 75 Z M0 25 H17 M83 25 H100 M0 75 H17 M83 75 H100" fill="none" stroke="${dark}" stroke-width="2"/></svg>`;
  }

  if (folder === 'arches') {
    const fills = [
      [base, mid, light, base, light, mid],
      [base, light, base, mid, base, base],
      [base, base, mid, light, mid, base],
      [mid, base, base, light, base, base],
      [base, base, base, base, base, light]
    ][variantIdx - 1];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${base}"/><path d="M-25 25 A25 25 0 0 1 25 25 M25 25 A25 25 0 0 1 75 25 M75 25 A25 25 0 0 1 125 25" fill="${fills[0]}" stroke="${dark}" stroke-width="2"/><path d="M0 50 A25 25 0 0 1 50 50 Z" fill="${fills[1]}" stroke="${dark}" stroke-width="2"/><path d="M50 50 A25 25 0 0 1 100 50 Z" fill="${fills[2]}" stroke="${dark}" stroke-width="2"/><path d="M-25 75 A25 25 0 0 1 25 75 Z M75 75 A25 25 0 0 1 125 75 Z" fill="${base}" stroke="${dark}" stroke-width="2"/><path d="M25 75 A25 25 0 0 1 75 75 Z" fill="${fills[3]}" stroke="${dark}" stroke-width="2"/><path d="M0 100 A25 25 0 0 1 50 100 Z" fill="${fills[4]}" stroke="${dark}" stroke-width="2"/><path d="M50 100 A25 25 0 0 1 100 100 Z" fill="${fills[5]}" stroke="${dark}" stroke-width="2"/><path d="M-25 125 A25 25 0 0 1 25 125 M25 125 A25 25 0 0 1 75 125 M75 125 A25 25 0 0 1 125 125" fill="${fills[0]}" stroke="${dark}" stroke-width="2"/></svg>`;
  }

  if (folder === 'sandstone') {
    const fills = [light, mid, light, base, light];
    const extras = [
      `<path d="M36 42 L50 28 L64 42" fill="none" stroke="${light}" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>`,
      ``,
      ``,
      `<path d="M40 62 L50 72 L60 62" fill="none" stroke="${light}" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>`,
      ``
    ];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${base}"/><polygon points="50,0 100,50 50,100 0,50" fill="${fills[variantIdx - 1]}"/><path d="M50 0 L100 50 L50 100 L0 50 Z" fill="none" stroke="${dark}" stroke-width="2.2"/>${extras[variantIdx - 1]}</svg>`;
  }

  if (folder === 'checker') {
    const extras = [
      `<path d="M10 10 H24" stroke="${light}" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>`,
      `<path d="M60 60 H76" stroke="${light}" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>`,
      `<circle cx="74" cy="26" r="2.2" fill="${base}"/>`,
      `<circle cx="26" cy="74" r="2.2" fill="${base}"/>`,
      ``
    ];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${light}"/><rect x="0" y="0" width="50" height="50" fill="${base}"/><rect x="50" y="50" width="50" height="50" fill="${base}"/><path d="M0 1 H100 M0 99 H100 M1 0 V100 M99 0 V100 M0 50 H100 M50 0 V100" stroke="${dark}" stroke-width="1.6"/>${extras[variantIdx - 1]}</svg>`;
  }

  if (folder === 'wood-h' || folder === 'wood-v') {
    const soft = mixHex(base, dark, 0.14);
    const faint = mixHex(base, dark, 0.08);
    const joints = [
      'M36 0 V25 M76 25 V50 M22 50 V75 M66 75 V100',
      'M62 0 V25 M24 25 V50 M78 50 V75 M34 75 V100',
      'M20 0 V25 M58 25 V50 M42 50 V75 M82 75 V100',
      'M74 0 V25 M38 25 V50 M68 50 V75 M18 75 V100',
      'M48 0 V25 M84 25 V50 M16 50 V75 M56 75 V100'
    ][variantIdx - 1];
    const grains = [
      'M8 12 H28 M46 37 H68 M34 62 H64 M12 87 H44',
      'M14 12 H44 M38 37 H72 M10 62 H42 M48 87 H80',
      'M32 12 H66 M12 37 H40 M54 62 H86 M22 87 H56',
      'M16 12 H52 M50 37 H82 M14 62 H46 M34 87 H70',
      'M10 12 H36 M22 37 H58 M32 62 H68 M66 87 H90'
    ][variantIdx - 1];
    const inner = `<rect x="0" y="25" width="100" height="25" fill="${soft}"/><rect x="0" y="75" width="100" height="25" fill="${faint}"/><path d="M0 1 H100 M0 99 H100 M0 25 H100 M0 50 H100 M0 75 H100" stroke="${dark}" stroke-width="1.8"/><path d="${joints}" stroke="${dark}" stroke-width="1.6" opacity="0.8"/><path d="${grains}" stroke="${light}" stroke-width="2" stroke-linecap="round" opacity="0.8"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${base}"/>${folder === 'wood-v' ? `<g transform="rotate(90 50 50)">${inner}</g>` : inner}</svg>`;
  }

  if (folder === 'parquet') {
    const accents = [
      `<rect x="0" y="0" width="50" height="16.7" fill="${light}" opacity="0.55"/><rect x="0" y="33.3" width="50" height="16.7" fill="${dark}" opacity="0.16"/><rect x="66.7" y="0" width="16.6" height="50" fill="${light}" opacity="0.5"/><rect x="0" y="50" width="16.7" height="50" fill="${dark}" opacity="0.16"/><rect x="33.3" y="50" width="16.7" height="50" fill="${light}" opacity="0.5"/><rect x="50" y="66.7" width="50" height="16.6" fill="${light}" opacity="0.55"/><g stroke="${dark}" stroke-width="1.2" stroke-linecap="round" opacity="0.34"><line x1="8" y1="24" x2="36" y2="24"/><line x1="58" y1="10" x2="58" y2="38"/><line x1="25" y1="62" x2="25" y2="88"/><line x1="60" y1="58" x2="88" y2="58"/></g>`,
      `<rect x="0" y="16.7" width="50" height="16.6" fill="${light}" opacity="0.58"/><rect x="50" y="0" width="16.7" height="50" fill="${dark}" opacity="0.18"/><rect x="83.3" y="0" width="16.7" height="50" fill="${light}" opacity="0.48"/><rect x="16.7" y="50" width="16.6" height="50" fill="${light}" opacity="0.55"/><rect x="50" y="50" width="50" height="16.7" fill="${light}" opacity="0.48"/><rect x="50" y="83.3" width="50" height="16.7" fill="${dark}" opacity="0.16"/><g stroke="${dark}" stroke-width="1.2" stroke-linecap="round" opacity="0.34"><line x1="12" y1="8" x2="40" y2="8"/><line x1="75" y1="14" x2="75" y2="42"/><line x1="8" y1="58" x2="8" y2="86"/><line x1="62" y1="75" x2="92" y2="75"/></g>`,
      `<rect x="0" y="0" width="50" height="16.7" fill="${dark}" opacity="0.16"/><rect x="0" y="33.3" width="50" height="16.7" fill="${light}" opacity="0.56"/><rect x="50" y="0" width="16.7" height="50" fill="${light}" opacity="0.52"/><rect x="0" y="50" width="16.7" height="50" fill="${light}" opacity="0.52"/><rect x="33.3" y="50" width="16.7" height="50" fill="${dark}" opacity="0.15"/><rect x="50" y="83.3" width="50" height="16.7" fill="${light}" opacity="0.54"/><g stroke="${dark}" stroke-width="1.2" stroke-linecap="round" opacity="0.34"><line x1="10" y1="42" x2="42" y2="42"/><line x1="91" y1="8" x2="91" y2="36"/><line x1="41" y1="60" x2="41" y2="90"/><line x1="58" y1="91" x2="86" y2="91"/></g>`,
      `<rect x="0" y="0" width="50" height="16.7" fill="${light}" opacity="0.48"/><rect x="66.7" y="0" width="16.6" height="50" fill="${dark}" opacity="0.16"/><rect x="83.3" y="0" width="16.7" height="50" fill="${light}" opacity="0.54"/><rect x="16.7" y="50" width="16.6" height="50" fill="${dark}" opacity="0.15"/><rect x="33.3" y="50" width="16.7" height="50" fill="${light}" opacity="0.56"/><rect x="50" y="50" width="50" height="16.7" fill="${light}" opacity="0.52"/><g stroke="${dark}" stroke-width="1.2" stroke-linecap="round" opacity="0.34"><line x1="6" y1="25" x2="32" y2="25"/><line x1="58" y1="16" x2="58" y2="44"/><line x1="25" y1="56" x2="25" y2="82"/><line x1="64" y1="75" x2="90" y2="75"/></g>`,
      `<rect x="0" y="16.7" width="50" height="16.6" fill="${dark}" opacity="0.16"/><rect x="0" y="33.3" width="50" height="16.7" fill="${light}" opacity="0.5"/><rect x="66.7" y="0" width="16.6" height="50" fill="${light}" opacity="0.56"/><rect x="0" y="50" width="16.7" height="50" fill="${light}" opacity="0.48"/><rect x="50" y="66.7" width="50" height="16.6" fill="${light}" opacity="0.56"/><rect x="50" y="50" width="50" height="16.7" fill="${dark}" opacity="0.15"/><g stroke="${dark}" stroke-width="1.2" stroke-linecap="round" opacity="0.34"><line x1="16" y1="8" x2="44" y2="8"/><line x1="91" y1="14" x2="91" y2="42"/><line x1="41" y1="58" x2="41" y2="86"/><line x1="56" y1="91" x2="84" y2="91"/></g>`
    ][variantIdx - 1];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${base}"/>${accents}<g stroke="${dark}" stroke-width="1.4" opacity="0.82"><line x1="0" y1="16.7" x2="50" y2="16.7"/><line x1="0" y1="33.3" x2="50" y2="33.3"/><line x1="66.7" y1="0" x2="66.7" y2="50"/><line x1="83.3" y1="0" x2="83.3" y2="50"/><line x1="16.7" y1="50" x2="16.7" y2="100"/><line x1="33.3" y1="50" x2="33.3" y2="100"/><line x1="50" y1="66.7" x2="100" y2="66.7"/><line x1="50" y1="83.3" x2="100" y2="83.3"/></g><g stroke="${dark}" stroke-width="2" opacity="0.95"><line x1="50" y1="0" x2="50" y2="100"/><line x1="0" y1="50" x2="100" y2="50"/><line x1="0" y1="0" x2="100" y2="0"/><line x1="0" y1="100" x2="100" y2="100"/><line x1="0" y1="0" x2="0" y2="100"/><line x1="100" y1="0" x2="100" y2="100"/></g></svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${base}"/></svg>`;
}

function buildThemeBlockSvg(theme, colors, variantIdx = 1) {
  const [base, dark, light] = colors;
  const alt = mixHex(base, dark, 0.16);
  const bright = mixHex(base, light, 0.45);
  const v = Math.max(0, Math.min(4, (Number(variantIdx) || 1) - 1));

  if (theme.folder === 'meadow') {
    const inner = `<rect x="0" y="2" width="100" height="21" fill="${base}"/><rect x="0" y="27" width="100" height="21" fill="${alt}"/><rect x="0" y="52" width="100" height="21" fill="${bright}"/><rect x="0" y="77" width="100" height="21" fill="${alt}"/><path d="M8 9 H48 M64 15 H92 M14 35 H58 M42 60 H88 M10 85 H52" stroke="${light}" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${dark}"/>${theme.blockFile === 'block-v.svg' ? `<g transform="rotate(90 50 50)">${inner}</g>` : inner}</svg>`;
  }

  if (theme.folder === 'winter') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${dark}"/><polygon points="4,4 96,4 82,18 18,18" fill="${light}"/><polygon points="4,4 18,18 18,82 4,96" fill="${bright}"/><polygon points="96,4 96,96 82,82 82,18" fill="${alt}"/><polygon points="4,96 18,82 82,82 96,96" fill="${mixHex(base, dark, 0.3)}"/><rect x="18" y="18" width="64" height="64" rx="4" fill="${base}"/><path d="M26 42 L44 24 M28 66 L66 28" stroke="${light}" stroke-width="4.5" stroke-linecap="round" opacity="0.75"/></svg>`;
  }

  if (theme.folder === 'desert') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${dark}"/><rect x="4" y="4" width="56" height="44" rx="3" fill="${base}"/><rect x="64" y="4" width="32" height="44" rx="3" fill="${alt}"/><rect x="4" y="52" width="34" height="44" rx="3" fill="${alt}"/><rect x="42" y="52" width="54" height="44" rx="3" fill="${bright}"/><path d="M12 14 H50 M12 22 H30 M50 62 H86" stroke="${light}" stroke-width="3" stroke-linecap="round" opacity="0.65"/></svg>`;
  }

  if (theme.folder === 'castle') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${dark}"/><rect x="4" y="4" width="44" height="27" rx="3" fill="${base}"/><rect x="52" y="4" width="44" height="27" rx="3" fill="${alt}"/><rect x="4" y="36" width="24" height="28" rx="3" fill="${alt}"/><rect x="32" y="36" width="42" height="28" rx="3" fill="${bright}"/><rect x="78" y="36" width="18" height="28" rx="3" fill="${alt}"/><rect x="4" y="69" width="44" height="27" rx="3" fill="${alt}"/><rect x="52" y="69" width="44" height="27" rx="3" fill="${base}"/><path d="M10 10 H40 M38 42 H68 M58 75 H88" stroke="${light}" stroke-width="2.6" stroke-linecap="round" opacity="0.6"/></svg>`;
  }

  if (theme.folder === 'magic') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${dark}"/><rect x="3" y="3" width="44" height="15" rx="2" fill="${base}"/><rect x="51" y="3" width="46" height="15" rx="2" fill="${alt}"/><rect x="3" y="22" width="24" height="15" rx="2" fill="${alt}"/><rect x="31" y="22" width="46" height="15" rx="2" fill="${bright}"/><rect x="81" y="22" width="16" height="15" rx="2" fill="${base}"/><rect x="3" y="41" width="54" height="15" rx="2" fill="${bright}"/><rect x="61" y="41" width="36" height="15" rx="2" fill="${alt}"/><rect x="3" y="60" width="32" height="15" rx="2" fill="${alt}"/><rect x="39" y="60" width="58" height="15" rx="2" fill="${base}"/><rect x="3" y="79" width="48" height="15" rx="2" fill="${base}"/><rect x="55" y="79" width="42" height="15" rx="2" fill="${bright}"/><path d="M8 7 H42 M36 26 H72 M8 45 H50 M44 64 H91 M60 83 H91" stroke="${light}" stroke-width="1.8" stroke-linecap="round" opacity="0.55"/></svg>`;
  }

  if (theme.folder === 'night') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${dark}"/><rect x="3" y="4" width="60" height="19" rx="2.5" fill="${base}"/><rect x="67" y="4" width="30" height="19" rx="2.5" fill="${alt}"/><rect x="3" y="27" width="32" height="19" rx="2.5" fill="${alt}"/><rect x="39" y="27" width="58" height="19" rx="2.5" fill="${bright}"/><rect x="3" y="50" width="56" height="19" rx="2.5" fill="${base}"/><rect x="63" y="50" width="34" height="19" rx="2.5" fill="${alt}"/><rect x="3" y="73" width="34" height="19" rx="2.5" fill="${alt}"/><rect x="41" y="73" width="56" height="19" rx="2.5" fill="${bright}"/><path d="M9 9 H54 M45 32 H90 M9 55 H50 M47 78 H90" stroke="${light}" stroke-width="2" stroke-linecap="round" opacity="0.55"/></svg>`;
  }

  if (theme.folder === 'cobble') {
    const mid = mixHex(base, light, 0.22);
    const layouts = [
      `<rect x="4" y="4" width="38" height="28" rx="11" fill="${base}"/><rect x="46" y="4" width="50" height="26" rx="10" fill="${bright}"/><rect x="4" y="36" width="26" height="28" rx="10" fill="${alt}"/><rect x="34" y="34" width="38" height="30" rx="12" fill="${mid}"/><rect x="76" y="34" width="20" height="32" rx="9" fill="${base}"/><rect x="4" y="68" width="46" height="28" rx="11" fill="${mid}"/><rect x="54" y="68" width="42" height="28" rx="11" fill="${alt}"/><path d="M12 11 H32 M56 11 H84 M44 42 H62 M14 75 H38" stroke="${light}" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>`,
      `<rect x="4" y="4" width="50" height="26" rx="10" fill="${alt}"/><rect x="58" y="4" width="38" height="28" rx="11" fill="${mid}"/><rect x="4" y="34" width="36" height="30" rx="12" fill="${bright}"/><rect x="44" y="36" width="26" height="28" rx="10" fill="${base}"/><rect x="74" y="36" width="22" height="28" rx="9" fill="${alt}"/><rect x="4" y="68" width="34" height="28" rx="10" fill="${base}"/><rect x="42" y="68" width="54" height="28" rx="11" fill="${bright}"/><path d="M14 11 H42 M68 11 H88 M14 42 H32 M54 75 H84" stroke="${light}" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>`,
      `<rect x="4" y="4" width="30" height="30" rx="11" fill="${mid}"/><rect x="38" y="4" width="34" height="26" rx="10" fill="${base}"/><rect x="76" y="4" width="20" height="30" rx="9" fill="${bright}"/><rect x="4" y="38" width="46" height="26" rx="11" fill="${alt}"/><rect x="54" y="34" width="42" height="30" rx="12" fill="${mid}"/><rect x="4" y="68" width="52" height="28" rx="11" fill="${bright}"/><rect x="60" y="68" width="36" height="28" rx="10" fill="${base}"/><path d="M12 12 H26 M46 11 H64 M64 42 H86 M16 75 H44" stroke="${light}" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>`,
      `<rect x="4" y="4" width="44" height="28" rx="11" fill="${bright}"/><rect x="52" y="4" width="44" height="28" rx="11" fill="${base}"/><rect x="4" y="36" width="24" height="28" rx="9" fill="${base}"/><rect x="32" y="36" width="40" height="28" rx="11" fill="${alt}"/><rect x="76" y="36" width="20" height="28" rx="9" fill="${mid}"/><rect x="4" y="68" width="38" height="28" rx="10" fill="${alt}"/><rect x="46" y="68" width="50" height="28" rx="11" fill="${base}"/><path d="M14 11 H38 M62 11 H86 M42 43 H62 M56 75 H84" stroke="${light}" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>`,
      `<rect x="4" y="4" width="26" height="28" rx="10" fill="${base}"/><rect x="34" y="4" width="62" height="26" rx="11" fill="${mid}"/><rect x="4" y="36" width="42" height="28" rx="11" fill="${bright}"/><rect x="50" y="34" width="46" height="30" rx="12" fill="${base}"/><rect x="4" y="68" width="54" height="28" rx="11" fill="${alt}"/><rect x="62" y="68" width="34" height="28" rx="10" fill="${bright}"/><path d="M46 11 H84 M14 43 H36 M60 42 H86 M70 75 H88" stroke="${light}" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>`
    ];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${dark}"/>${layouts[v]}</svg>`;
  }

  if (theme.folder === 'brick') {
    const schemes = [
      [base, alt, alt, bright, base, bright, base, base, alt, bright, 'M9 9 H41 M35 32 H67 M9 55 H43 M37 78 H69'],
      [alt, bright, base, alt, bright, base, bright, bright, base, alt, 'M57 9 H91 M9 32 H21 M59 55 H91 M37 78 H69'],
      [bright, base, bright, base, alt, alt, base, alt, bright, base, 'M9 9 H41 M35 32 H67 M59 55 H91 M37 78 H69'],
      [base, base, alt, bright, alt, bright, alt, base, bright, alt, 'M57 9 H91 M35 32 H67 M9 55 H43 M9 78 H23'],
      [alt, base, bright, base, bright, base, alt, bright, alt, base, 'M9 9 H41 M81 32 H93 M9 55 H43 M59 55 H91']
    ][v];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${dark}"/><rect x="3" y="4" width="44" height="19" rx="2.5" fill="${schemes[0]}"/><rect x="51" y="4" width="46" height="19" rx="2.5" fill="${schemes[1]}"/><rect x="3" y="27" width="22" height="19" rx="2.5" fill="${schemes[2]}"/><rect x="29" y="27" width="44" height="19" rx="2.5" fill="${schemes[3]}"/><rect x="77" y="27" width="20" height="19" rx="2.5" fill="${schemes[4]}"/><rect x="3" y="50" width="46" height="19" rx="2.5" fill="${schemes[5]}"/><rect x="53" y="50" width="44" height="19" rx="2.5" fill="${schemes[6]}"/><rect x="3" y="73" width="24" height="19" rx="2.5" fill="${schemes[7]}"/><rect x="31" y="73" width="44" height="19" rx="2.5" fill="${schemes[8]}"/><rect x="79" y="73" width="18" height="19" rx="2.5" fill="${schemes[9]}"/><path d="${schemes[10]}" stroke="${light}" stroke-width="2" stroke-linecap="round" opacity="0.6"/></svg>`;
  }

  if (theme.folder === 'mossstone') {
    const moss = '#66A35E';
    const mossHi = '#86C47C';
    const layouts = [
      `<rect x="4" y="4" width="52" height="28" rx="3" fill="${base}"/><rect x="60" y="4" width="36" height="28" rx="3" fill="${alt}"/><rect x="4" y="36" width="32" height="28" rx="3" fill="${alt}"/><rect x="40" y="36" width="56" height="28" rx="3" fill="${bright}"/><rect x="4" y="68" width="46" height="28" rx="3" fill="${bright}"/><rect x="54" y="68" width="42" height="28" rx="3" fill="${base}"/><path d="M10 10 H44 M46 42 H82 M10 74 H40" stroke="${light}" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/><path d="M4 26 Q14 20 24 27 Q32 23 38 32 L4 32 Z M62 60 Q72 53 84 60 Q91 57 96 64 L62 64 Z" fill="${moss}"/><path d="M8 29 Q16 24 24 29 M68 62 Q78 57 88 62" fill="none" stroke="${mossHi}" stroke-width="2.2" stroke-linecap="round"/>`,
      `<rect x="4" y="4" width="38" height="28" rx="3" fill="${alt}"/><rect x="46" y="4" width="50" height="28" rx="3" fill="${bright}"/><rect x="4" y="36" width="54" height="28" rx="3" fill="${base}"/><rect x="62" y="36" width="34" height="28" rx="3" fill="${alt}"/><rect x="4" y="68" width="34" height="28" rx="3" fill="${base}"/><rect x="42" y="68" width="54" height="28" rx="3" fill="${bright}"/><path d="M52 10 H86 M10 42 H46 M48 74 H84" stroke="${light}" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/><path d="M56 4 L92 4 L92 12 Q80 18 70 11 Q62 16 56 10 Z M4 88 Q16 80 28 88 Q34 85 38 96 L4 96 Z" fill="${moss}"/><path d="M62 8 Q74 13 84 8" fill="none" stroke="${mossHi}" stroke-width="2.2" stroke-linecap="round"/>`,
      `<rect x="4" y="4" width="46" height="28" rx="3" fill="${bright}"/><rect x="54" y="4" width="42" height="28" rx="3" fill="${base}"/><rect x="4" y="36" width="26" height="28" rx="3" fill="${base}"/><rect x="34" y="36" width="40" height="28" rx="3" fill="${alt}"/><rect x="78" y="36" width="18" height="28" rx="3" fill="${bright}"/><rect x="4" y="68" width="56" height="28" rx="3" fill="${alt}"/><rect x="64" y="68" width="32" height="28" rx="3" fill="${bright}"/><path d="M10 10 H40 M60 10 H86 M10 74 H48" stroke="${light}" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/><path d="M34 36 L68 36 L68 43 Q58 49 48 42 Q40 48 34 42 Z M64 89 Q76 82 88 89 L96 86 L96 96 L64 96 Z" fill="${moss}"/><path d="M40 40 Q52 44 62 40" fill="none" stroke="${mossHi}" stroke-width="2.2" stroke-linecap="round"/>`,
      `<rect x="4" y="4" width="58" height="28" rx="3" fill="${base}"/><rect x="66" y="4" width="30" height="28" rx="3" fill="${bright}"/><rect x="4" y="36" width="40" height="28" rx="3" fill="${bright}"/><rect x="48" y="36" width="48" height="28" rx="3" fill="${base}"/><rect x="4" y="68" width="42" height="28" rx="3" fill="${base}"/><rect x="50" y="68" width="46" height="28" rx="3" fill="${alt}"/><path d="M10 10 H50 M10 42 H36 M54 42 H86 M56 74 H86" stroke="${light}" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/><path d="M4 58 Q16 51 28 58 Q36 55 44 64 L4 64 Z M66 4 L96 4 L96 14 Q86 19 76 12 Q70 16 66 10 Z" fill="${moss}"/><path d="M10 61 Q20 56 32 61" fill="none" stroke="${mossHi}" stroke-width="2.2" stroke-linecap="round"/>`,
      `<rect x="4" y="4" width="34" height="28" rx="3" fill="${bright}"/><rect x="42" y="4" width="54" height="28" rx="3" fill="${base}"/><rect x="4" y="36" width="48" height="28" rx="3" fill="${alt}"/><rect x="56" y="36" width="40" height="28" rx="3" fill="${bright}"/><rect x="4" y="68" width="52" height="28" rx="3" fill="${bright}"/><rect x="60" y="68" width="36" height="28" rx="3" fill="${base}"/><path d="M48 10 H86 M62 42 H88 M10 74 H46" stroke="${light}" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/><path d="M4 4 L34 4 L34 12 Q24 18 14 11 Q8 15 4 11 Z M44 68 L74 68 L74 75 Q64 81 54 74 Q48 79 44 74 Z" fill="${moss}"/><path d="M50 72 Q60 76 68 72" fill="none" stroke="${mossHi}" stroke-width="2.2" stroke-linecap="round"/>`
    ];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${dark}"/>${layouts[v]}</svg>`;
  }

  if (theme.folder === 'hedge') {
    const midLeaf = mixHex(base, dark, 0.28);
    const layouts = [
      `<g fill="${midLeaf}"><circle cx="18" cy="22" r="20"/><circle cx="52" cy="18" r="22"/><circle cx="84" cy="24" r="19"/><circle cx="24" cy="56" r="22"/><circle cx="62" cy="54" r="24"/><circle cx="88" cy="60" r="18"/><circle cx="20" cy="86" r="20"/><circle cx="54" cy="86" r="21"/><circle cx="84" cy="86" r="19"/></g><g fill="${base}"><circle cx="20" cy="18" r="15"/><circle cx="56" cy="20" r="16"/><circle cx="82" cy="28" r="14"/><circle cx="30" cy="52" r="16"/><circle cx="66" cy="52" r="17"/><circle cx="22" cy="80" r="15"/><circle cx="56" cy="80" r="15"/><circle cx="82" cy="82" r="13"/></g><g fill="${bright}"><ellipse cx="22" cy="14" rx="10" ry="6"/><ellipse cx="58" cy="16" rx="11" ry="6"/><ellipse cx="32" cy="46" rx="11" ry="6.5"/><ellipse cx="68" cy="47" rx="11" ry="6"/><ellipse cx="56" cy="75" rx="10" ry="5.5"/></g><path d="M16 12 Q22 9 28 12 M52 14 Q58 11 64 14 M26 44 Q32 41 38 44 M62 45 Q68 42 74 45" fill="none" stroke="${light}" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>`,
      `<g fill="${midLeaf}"><circle cx="24" cy="20" r="21"/><circle cx="62" cy="22" r="22"/><circle cx="88" cy="20" r="18"/><circle cx="16" cy="54" r="20"/><circle cx="50" cy="56" r="24"/><circle cx="82" cy="56" r="21"/><circle cx="26" cy="86" r="20"/><circle cx="62" cy="84" r="22"/><circle cx="88" cy="86" r="18"/></g><g fill="${base}"><circle cx="26" cy="20" r="15"/><circle cx="66" cy="20" r="16"/><circle cx="18" cy="50" r="14"/><circle cx="52" cy="52" r="17"/><circle cx="80" cy="54" r="15"/><circle cx="28" cy="80" r="15"/><circle cx="66" cy="80" r="16"/></g><g fill="${bright}"><ellipse cx="28" cy="15" rx="10" ry="6"/><ellipse cx="68" cy="15" rx="11" ry="6"/><ellipse cx="52" cy="46" rx="12" ry="6.5"/><ellipse cx="80" cy="49" rx="9" ry="5.5"/><ellipse cx="28" cy="75" rx="10" ry="5.5"/></g><path d="M22 13 Q28 10 34 13 M62 13 Q68 10 74 13 M46 44 Q52 41 58 44 M22 73 Q28 70 34 73" fill="none" stroke="${light}" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>`,
      `<g fill="${midLeaf}"><circle cx="16" cy="24" r="20"/><circle cx="48" cy="20" r="21"/><circle cx="80" cy="22" r="22"/><circle cx="28" cy="58" r="23"/><circle cx="66" cy="54" r="22"/><circle cx="18" cy="86" r="19"/><circle cx="52" cy="88" r="21"/><circle cx="84" cy="84" r="20"/></g><g fill="${base}"><circle cx="18" cy="22" r="14"/><circle cx="48" cy="18" r="15"/><circle cx="78" cy="22" r="16"/><circle cx="30" cy="54" r="16"/><circle cx="68" cy="52" r="16"/><circle cx="52" cy="82" r="15"/><circle cx="82" cy="78" r="14"/></g><g fill="${bright}"><ellipse cx="48" cy="14" rx="10" ry="6"/><ellipse cx="78" cy="17" rx="11" ry="6"/><ellipse cx="30" cy="48" rx="11" ry="6"/><ellipse cx="68" cy="47" rx="10" ry="6"/><ellipse cx="82" cy="73" rx="9" ry="5.5"/></g><path d="M42 12 Q48 9 54 12 M72 15 Q78 12 84 15 M24 46 Q30 43 36 46 M62 45 Q68 42 74 45" fill="none" stroke="${light}" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>`,
      `<g fill="${midLeaf}"><circle cx="22" cy="18" r="20"/><circle cx="58" cy="18" r="22"/><circle cx="86" cy="26" r="19"/><circle cx="20" cy="52" r="22"/><circle cx="56" cy="54" r="23"/><circle cx="86" cy="58" r="18"/><circle cx="24" cy="84" r="21"/><circle cx="60" cy="86" r="21"/><circle cx="86" cy="86" r="18"/></g><g fill="${base}"><circle cx="24" cy="16" r="14"/><circle cx="60" cy="18" r="16"/><circle cx="22" cy="48" r="16"/><circle cx="58" cy="50" r="16"/><circle cx="84" cy="56" r="13"/><circle cx="26" cy="80" r="15"/><circle cx="62" cy="80" r="15"/></g><g fill="${bright}"><ellipse cx="24" cy="12" rx="10" ry="5.5"/><ellipse cx="60" cy="13" rx="11" ry="6"/><ellipse cx="22" cy="42" rx="11" ry="6"/><ellipse cx="58" cy="45" rx="11" ry="6"/><ellipse cx="62" cy="75" rx="10" ry="5.5"/></g><path d="M18 10 Q24 7 30 10 M54 11 Q60 8 66 11 M16 40 Q22 37 28 40 M56 73 Q62 70 68 73" fill="none" stroke="${light}" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>`,
      `<g fill="${midLeaf}"><circle cx="18" cy="20" r="21"/><circle cx="54" cy="22" r="22"/><circle cx="84" cy="20" r="20"/><circle cx="32" cy="54" r="24"/><circle cx="72" cy="54" r="23"/><circle cx="18" cy="84" r="20"/><circle cx="50" cy="86" r="22"/><circle cx="82" cy="84" r="20"/></g><g fill="${base}"><circle cx="20" cy="18" r="15"/><circle cx="56" cy="20" r="15"/><circle cx="82" cy="20" r="14"/><circle cx="34" cy="50" r="17"/><circle cx="72" cy="50" r="16"/><circle cx="20" cy="78" r="14"/><circle cx="52" cy="80" r="16"/></g><g fill="${bright}"><ellipse cx="20" cy="13" rx="10" ry="6"/><ellipse cx="82" cy="15" rx="9" ry="5.5"/><ellipse cx="34" cy="44" rx="12" ry="6.5"/><ellipse cx="72" cy="45" rx="11" ry="6"/><ellipse cx="52" cy="75" rx="11" ry="6"/></g><path d="M14 11 Q20 8 26 11 M28 42 Q34 39 40 42 M66 43 Q72 40 78 43 M46 73 Q52 70 58 73" fill="none" stroke="${light}" stroke-width="2.4" stroke-linecap="round" opacity="0.8"/>`
    ];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${dark}"/>${layouts[v]}</svg>`;
  }

  if (theme.folder === 'obsidian') {
    const layouts = [
      `<polygon points="4,4 54,4 44,38 4,46" fill="${bright}"/><polygon points="58,4 96,4 96,42 48,38" fill="${base}"/><polygon points="4,50 44,42 62,70 4,96" fill="${base}"/><polygon points="48,42 96,46 96,96 66,70" fill="${alt}"/><polygon points="8,96 62,74 92,96" fill="${bright}"/><path d="M12 12 L44 12 M14 19 L34 19 M58 14 L86 14 M18 60 L44 54" stroke="${light}" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>`,
      `<polygon points="4,4 42,4 52,40 4,34" fill="${base}"/><polygon points="46,4 96,4 96,48 56,40" fill="${bright}"/><polygon points="4,38 52,44 36,96 4,96" fill="${alt}"/><polygon points="56,44 96,52 96,96 40,96" fill="${base}"/><polygon points="40,92 56,48 76,92" fill="${bright}" opacity="0.55"/><path d="M54 12 L86 12 M62 20 L84 20 M14 14 L34 14 M58 64 L84 68" stroke="${light}" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>`,
      `<polygon points="4,4 64,4 50,34 4,42" fill="${base}"/><polygon points="68,4 96,4 96,54 54,36" fill="${alt}"/><polygon points="4,46 50,38 72,66 4,76" fill="${bright}"/><polygon points="4,80 72,70 60,96 4,96" fill="${alt}"/><polygon points="76,66 96,58 96,96 64,96" fill="${base}"/><path d="M14 14 L52 14 M16 54 L46 48 M22 62 L44 58 M76 74 L90 70" stroke="${light}" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>`,
      `<polygon points="4,4 48,4 38,44 4,52" fill="${bright}"/><polygon points="52,4 96,4 96,36 42,44" fill="${base}"/><polygon points="42,48 96,40 96,74 56,78" fill="${bright}"/><polygon points="4,56 38,48 52,80 4,96" fill="${alt}"/><polygon points="10,96 56,82 96,78 96,96" fill="${base}"/><path d="M12 12 L38 12 M52 54 L86 49 M62 62 L84 59 M16 20 L30 20" stroke="${light}" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>`,
      `<polygon points="4,4 58,4 66,36 4,28" fill="${alt}"/><polygon points="62,4 96,4 96,48 70,38" fill="${bright}"/><polygon points="4,32 66,40 46,72 4,66" fill="${bright}"/><polygon points="70,42 96,52 96,96 50,74" fill="${base}"/><polygon points="4,70 46,76 46,96 4,96" fill="${base}"/><polygon points="50,78 92,96 50,96" fill="${alt}"/><path d="M70 12 L90 12 M14 42 L52 46 M20 50 L44 53 M12 80 L36 82" stroke="${light}" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>`
    ];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${dark}"/>${layouts[v]}</svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${base}"/></svg>`;
}

const _themeSvgCache = new Map();

function getThemeByCode(code) {
  if (!code || code === '.') return THEME_BANK[0];
  return THEME_BANK.find((theme) => theme.code === code) || THEME_BANK[0];
}

function getThemeWallColor(code, tileColors = null, isBlock = false, row = null, col = null) {
  const theme = getThemeByCode(code);
  const cellKey = (row !== null && col !== null) ? `${row},${col}` : null;
  const key = isBlock ? `${code}:block` : code;
  const custom = tileColors ? ((cellKey && tileColors[cellKey]) || tileColors[key] || tileColors[code]) : null;
  const parsed = normalizeCustomTileColors(custom, isBlock);
  if (parsed && parsed[1]) return parsed[1];
  return theme ? theme.wallColor : '#164354';
}

function getGoalHaloRgb(code, tileColors = null, row = null, col = null) {
  const theme = getThemeByCode(code);
  const cellKey = (row !== null && col !== null) ? `${row},${col}` : null;
  const custom = tileColors ? ((cellKey && tileColors[cellKey]) || tileColors[code]) : null;
  const parsed = normalizeCustomTileColors(custom, false);
  const baseHex = (parsed && parsed[0]) || (theme && theme.defaultColors && theme.defaultColors[0]) || '#F8FCFD';
  const { r, g, b } = hexToRgb(baseHex);
  const greenness = Math.max(0, Math.min(1, (g - Math.max(r, b)) / 6));
  const haloHex = mixHex('#A9E0C3', '#8ECAE6', greenness);
  const halo = hexToRgb(haloHex);
  return `${halo.r}, ${halo.g}, ${halo.b}`;
}

function getEnemyHaloRgb(code, tileColors = null, row = null, col = null) {
  const theme = getThemeByCode(code);
  const cellKey = (row !== null && col !== null) ? `${row},${col}` : null;
  const custom = tileColors ? ((cellKey && tileColors[cellKey]) || tileColors[code]) : null;
  const parsed = normalizeCustomTileColors(custom, false);
  const baseHex = (parsed && parsed[0]) || (theme && theme.defaultColors && theme.defaultColors[0]) || '#F8FCFD';
  const { r, g, b } = hexToRgb(baseHex);
  const redness = Math.max(0, Math.min(1, (r - Math.max(g, b) - 14) / 22));
  const haloHex = mixHex('#EE9E9E', '#C39BE8', redness);
  const halo = hexToRgb(haloHex);
  return `${halo.r}, ${halo.g}, ${halo.b}`;
}

function getThemeAssetSrc(code, kind = 'tile', basePath = 'Data/Games-Data/Vakkenspel/Themes/', row = 0, col = 0, tileColors = null) {
  const theme = getThemeByCode(code);
  if (!theme || !theme.folder) return '';
  const isBlock = kind === 'block';
  if (isBlock && theme.tileOnly) return '';
  if (!isBlock && theme.blockOnly) return '';

  const cellKey = (row !== null && col !== null) ? `${row},${col}` : null;
  const colorKey = isBlock ? `${code}:block` : code;
  const customRaw = tileColors
    ? ((cellKey && tileColors[cellKey]) || tileColors[colorKey] || (!isBlock ? tileColors[code] : null))
    : null;
  const customColors = normalizeCustomTileColors(customRaw, isBlock);

  const variants = Math.max(1, Number(isBlock ? theme.blockVariants : theme.tileVariants) || 1);
  const r = Number(row) || 0;
  const c = Number(col) || 0;
  const variantIdx = (variants === 1 || (row === null && col === null))
    ? 1
    : ((r * 2 + c) % variants) + 1;

  if (customColors) {
    const cacheKey = `${theme.id}|${kind}|${variantIdx}|${customColors.join(',')}`;
    if (_themeSvgCache.has(cacheKey)) return _themeSvgCache.get(cacheKey);
    const svg = isBlock
      ? buildThemeBlockSvg(theme, customColors, variantIdx)
      : buildThemeTileSvg(theme.folder, variantIdx, customColors);
    const uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    if (_themeSvgCache.size > 250) _themeSvgCache.clear();
    _themeSvgCache.set(cacheKey, uri);
    return uri;
  }

  if (isBlock) {
    const blockFile = variantIdx === 1 ? (theme.blockFile || 'block.svg') : `block-${variantIdx}.svg`;
    return `${basePath}${theme.folder}/${blockFile}`;
  }
  const fileName = variantIdx === 1 ? 'tile.svg' : `tile-${variantIdx}.svg`;
  return `${basePath}${theme.folder}/${fileName}`;
}
