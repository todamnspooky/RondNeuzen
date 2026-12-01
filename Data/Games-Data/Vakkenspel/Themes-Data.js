const THEME_BANK = Object.freeze([
  Object.freeze({
    id: 'default',
    code: '.',
    label: 'Standaard',
    swatch: '#F8FCFD',
    wallColor: '#164354',
    matchingHue: 'default',
    folder: null,
    tileVariants: 1
  }),
  Object.freeze({
    id: 'meadow',
    code: 'M',
    label: 'Weide',
    swatch: '#D9F0D8',
    wallColor: '#6B4224',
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
    matchingHue: 'winter',
    folder: 'winter',
    tileVariants: 5
  }),
  Object.freeze({
    id: 'castle',
    code: 'C',
    label: 'Kasteel',
    swatch: '#E5E7EB',
    wallColor: '#475569',
    matchingHue: 'castle',
    folder: 'castle',
    tileVariants: 5
  }),
  Object.freeze({
    id: 'desert',
    code: 'D',
    label: 'Woestijn',
    swatch: '#FBEBD2',
    wallColor: '#A67C46',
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
    matchingHue: 'night',
    folder: 'night',
    tileVariants: 5
  })
]);

function getThemeByCode(code) {
  if (!code || code === '.') return THEME_BANK[0];
  return THEME_BANK.find((theme) => theme.code === code) || THEME_BANK[0];
}

function getThemeAssetSrc(code, kind = 'tile', basePath = 'Data/Games-Data/Vakkenspel/Themes/', row = 0, col = 0) {
  const theme = getThemeByCode(code);
  if (!theme || !theme.folder) return '';
  if (kind === 'block') {
    const blockFile = theme.blockFile || 'block.svg';
    return `${basePath}${theme.folder}/${blockFile}`;
  }
  const variants = Math.max(1, Number(theme.tileVariants) || 1);
  if (variants === 1 || (row === null && col === null)) {
    return `${basePath}${theme.folder}/tile.svg`;
  }
  const r = Number(row) || 0;
  const c = Number(col) || 0;
  const idx = ((r * 2 + c) % variants) + 1;
  const fileName = idx === 1 ? 'tile.svg' : `tile-${idx}.svg`;
  return `${basePath}${theme.folder}/${fileName}`;
}
