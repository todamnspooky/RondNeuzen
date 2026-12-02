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

function buildThemeBlockSvg(theme, colors) {
  const [base, dark, light] = colors;
  const alt = mixHex(base, dark, 0.16);
  const bright = mixHex(base, light, 0.45);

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

function getThemeAssetSrc(code, kind = 'tile', basePath = 'Data/Games-Data/Vakkenspel/Themes/', row = 0, col = 0, tileColors = null) {
  const theme = getThemeByCode(code);
  if (!theme || !theme.folder) return '';
  const isBlock = kind === 'block';
  if (isBlock && theme.tileOnly) return '';

  const cellKey = (row !== null && col !== null) ? `${row},${col}` : null;
  const colorKey = isBlock ? `${code}:block` : code;
  const customRaw = tileColors
    ? ((cellKey && tileColors[cellKey]) || tileColors[colorKey] || (!isBlock ? tileColors[code] : null))
    : null;
  const customColors = normalizeCustomTileColors(customRaw, isBlock);

  const variants = Math.max(1, Number(theme.tileVariants) || 1);
  const r = Number(row) || 0;
  const c = Number(col) || 0;
  const variantIdx = (isBlock || variants === 1 || (row === null && col === null))
    ? 1
    : ((r * 2 + c) % variants) + 1;

  if (customColors) {
    const cacheKey = `${theme.id}|${kind}|${variantIdx}|${customColors.join(',')}`;
    if (_themeSvgCache.has(cacheKey)) return _themeSvgCache.get(cacheKey);
    const svg = isBlock
      ? buildThemeBlockSvg(theme, customColors)
      : buildThemeTileSvg(theme.folder, variantIdx, customColors);
    const uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    if (_themeSvgCache.size > 250) _themeSvgCache.clear();
    _themeSvgCache.set(cacheKey, uri);
    return uri;
  }

  if (isBlock) {
    const blockFile = theme.blockFile || 'block.svg';
    return `${basePath}${theme.folder}/${blockFile}`;
  }
  const fileName = variantIdx === 1 ? 'tile.svg' : `tile-${variantIdx}.svg`;
  return `${basePath}${theme.folder}/${fileName}`;
}
