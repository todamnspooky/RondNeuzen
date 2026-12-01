const SPRITE_HUE_PRESETS = Object.freeze([
  Object.freeze({
    id: 'default',
    label: 'Standaard',
    swatch: '#D94B4B'
  }),
  Object.freeze({
    id: 'winter',
    label: 'Winter (IJsblauw)',
    swatch: '#5BC0EB',
    primary: '#7DD3FC',
    primaryDark: '#38BDF8',
    secondary: '#E0F2FE'
  }),
  Object.freeze({
    id: 'castle',
    label: 'Kasteel (Steengrijs)',
    swatch: '#94A3B8',
    primary: '#CBD5E1',
    primaryDark: '#94A3B8',
    secondary: '#FDE68A'
  }),
  Object.freeze({
    id: 'desert',
    label: 'Woestijn (Zandgoud)',
    swatch: '#E5A952',
    primary: '#F3C06B',
    primaryDark: '#D99B3D',
    secondary: '#FDE8C4'
  }),
  Object.freeze({
    id: 'magic',
    label: 'Magisch (Paars)',
    swatch: '#A855F7',
    primary: '#C084FC',
    primaryDark: '#9333EA',
    secondary: '#F3E8FF'
  }),
  Object.freeze({
    id: 'night',
    label: 'Nacht (Donkerblauw)',
    swatch: '#3B82F6',
    primary: '#60A5FA',
    primaryDark: '#2563EB',
    secondary: '#BFDBFE'
  })
]);

const ANIMAL_SPRITES = Object.freeze({
  ladybug: Object.freeze({
    fallback: 'Data/Games-Data/Vakkenspel/Sprite/lieveheersbeestje.svg',
    tokens: Object.freeze({
      primary: ['#D94B4B']
    }),
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <line x1="30" y1="42" x2="15" y2="34" stroke="#164354" stroke-width="4" stroke-linecap="round"/>
  <line x1="26" y1="58" x2="12" y2="58" stroke="#164354" stroke-width="4" stroke-linecap="round"/>
  <line x1="30" y1="74" x2="16" y2="82" stroke="#164354" stroke-width="4" stroke-linecap="round"/>
  <line x1="70" y1="42" x2="85" y2="34" stroke="#164354" stroke-width="4" stroke-linecap="round"/>
  <line x1="74" y1="58" x2="88" y2="58" stroke="#164354" stroke-width="4" stroke-linecap="round"/>
  <line x1="70" y1="74" x2="84" y2="82" stroke="#164354" stroke-width="4" stroke-linecap="round"/>
  <path d="M43 22 Q36 10 29 12" fill="none" stroke="#164354" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M57 22 Q64 10 71 12" fill="none" stroke="#164354" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="29" cy="12" r="3.5" fill="#164354"/>
  <circle cx="71" cy="12" r="3.5" fill="#164354"/>
  <circle cx="50" cy="31" r="15" fill="#164354"/>
  <circle cx="43" cy="26" r="3.8" fill="#F8FCFD"/>
  <circle cx="57" cy="26" r="3.8" fill="#F8FCFD"/>
  <circle cx="43" cy="25" r="1.7" fill="#164354"/>
  <circle cx="57" cy="25" r="1.7" fill="#164354"/>
  <ellipse cx="50" cy="60" rx="28" ry="30" fill="#D94B4B" stroke="#164354" stroke-width="4"/>
  <path d="M27 42 Q50 34 73 42" fill="none" stroke="#164354" stroke-width="4"/>
  <line x1="50" y1="38" x2="50" y2="90" stroke="#164354" stroke-width="4"/>
  <circle cx="37" cy="52" r="5" fill="#164354"/>
  <circle cx="63" cy="52" r="5" fill="#164354"/>
  <circle cx="34" cy="68" r="5" fill="#164354"/>
  <circle cx="66" cy="68" r="5" fill="#164354"/>
  <circle cx="42" cy="80" r="4" fill="#164354"/>
  <circle cx="58" cy="80" r="4" fill="#164354"/>
</svg>`
  }),
  mouse: Object.freeze({
    fallback: 'Data/Games-Data/Vakkenspel/Sprite/muis.svg',
    tokens: Object.freeze({
      primary: ['#C7D7DE'],
      primaryDark: ['#B8C9D0'],
      secondary: ['#F2B6A0']
    }),
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <path d="M50 82 Q64 93 52 96" fill="none" stroke="#F2B6A0" stroke-width="5" stroke-linecap="round"/>
  <path d="M50 82 Q64 93 52 96" fill="none" stroke="#164354" stroke-width="2" stroke-linecap="round"/>
  <circle cx="31" cy="39" r="13" fill="#B8C9D0" stroke="#164354" stroke-width="3.5"/>
  <circle cx="31" cy="39" r="7.5" fill="#F2B6A0"/>
  <circle cx="69" cy="39" r="13" fill="#B8C9D0" stroke="#164354" stroke-width="3.5"/>
  <circle cx="69" cy="39" r="7.5" fill="#F2B6A0"/>
  <path d="M50 13 C64 13 73 35 73 56 C73 74 63 84 50 84 C37 84 27 74 27 56 C27 35 36 13 50 13 Z" fill="#C7D7DE" stroke="#164354" stroke-width="4"/>
  <line x1="36" y1="22" x2="21" y2="17" stroke="#164354" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="35" y1="27" x2="20" y2="27" stroke="#164354" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="64" y1="22" x2="79" y2="17" stroke="#164354" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="65" y1="27" x2="80" y2="27" stroke="#164354" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="43" cy="29" r="3.4" fill="#164354"/>
  <circle cx="57" cy="29" r="3.4" fill="#164354"/>
  <circle cx="44" cy="28" r="1.2" fill="#F8FCFD"/>
  <circle cx="58" cy="28" r="1.2" fill="#F8FCFD"/>
  <circle cx="50" cy="14" r="4.8" fill="#F2B6A0" stroke="#164354" stroke-width="2.5"/>
</svg>`
  }),
  rabbit: Object.freeze({
    fallback: 'Data/Games-Data/Vakkenspel/Sprite/konijn.svg',
    tokens: Object.freeze({
      primary: ['#E6D2BC'],
      primaryDark: ['#D8BE9F'],
      secondary: ['#F2B6A0']
    }),
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <circle cx="50" cy="83" r="10" fill="#F8FCFD" stroke="#164354" stroke-width="3.5"/>
  <ellipse cx="50" cy="54" rx="23" ry="28" fill="#E6D2BC" stroke="#164354" stroke-width="4"/>
  <ellipse cx="50" cy="30" rx="18" ry="16" fill="#E6D2BC" stroke="#164354" stroke-width="4"/>
  <ellipse cx="36" cy="52" rx="7.5" ry="19" transform="rotate(14 36 52)" fill="#D8BE9F" stroke="#164354" stroke-width="3.5"/>
  <ellipse cx="36" cy="52" rx="3.5" ry="12" transform="rotate(14 36 52)" fill="#F2B6A0"/>
  <ellipse cx="64" cy="52" rx="7.5" ry="19" transform="rotate(-14 64 52)" fill="#D8BE9F" stroke="#164354" stroke-width="3.5"/>
  <ellipse cx="64" cy="52" rx="3.5" ry="12" transform="rotate(-14 64 52)" fill="#F2B6A0"/>
  <circle cx="42" cy="25" r="3.4" fill="#164354"/>
  <circle cx="58" cy="25" r="3.4" fill="#164354"/>
  <circle cx="43" cy="24" r="1.2" fill="#F8FCFD"/>
  <circle cx="59" cy="24" r="1.2" fill="#F8FCFD"/>
  <ellipse cx="50" cy="16" rx="4.5" ry="3.2" fill="#F2B6A0" stroke="#164354" stroke-width="2"/>
</svg>`
  }),
  frog: Object.freeze({
    fallback: 'Data/Games-Data/Vakkenspel/Sprite/kikker.svg',
    tokens: Object.freeze({
      primary: ['#6EC282'],
      primaryDark: ['#58A86B'],
      secondary: ['#9AD9A8']
    }),
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <ellipse cx="26" cy="36" rx="11" ry="7" transform="rotate(-35 26 36)" fill="#58A86B" stroke="#164354" stroke-width="3.5"/>
  <ellipse cx="74" cy="36" rx="11" ry="7" transform="rotate(35 74 36)" fill="#58A86B" stroke="#164354" stroke-width="3.5"/>
  <ellipse cx="27" cy="70" rx="13" ry="9" transform="rotate(28 27 70)" fill="#58A86B" stroke="#164354" stroke-width="3.5"/>
  <ellipse cx="73" cy="70" rx="13" ry="9" transform="rotate(-28 73 70)" fill="#58A86B" stroke="#164354" stroke-width="3.5"/>
  <ellipse cx="50" cy="54" rx="23" ry="29" fill="#6EC282" stroke="#164354" stroke-width="4"/>
  <ellipse cx="50" cy="60" rx="12" ry="15" fill="#9AD9A8"/>
  <circle cx="37" cy="29" r="8.5" fill="#F8FCFD" stroke="#164354" stroke-width="3.5"/>
  <circle cx="63" cy="29" r="8.5" fill="#F8FCFD" stroke="#164354" stroke-width="3.5"/>
  <circle cx="37" cy="26" r="4" fill="#164354"/>
  <circle cx="63" cy="26" r="4" fill="#164354"/>
  <circle cx="38" cy="25" r="1.4" fill="#F8FCFD"/>
  <circle cx="64" cy="25" r="1.4" fill="#F8FCFD"/>
</svg>`
  })
});

function getAnimalSpriteSrc(animalId, hueId = 'default') {
  const entry = ANIMAL_SPRITES[animalId];
  if (!entry) return '';
  if (!hueId || hueId === 'default') return entry.fallback;

  const preset = SPRITE_HUE_PRESETS.find((item) => item.id === hueId);
  if (!preset || preset.id === 'default') return entry.fallback;

  let recolored = entry.svg;
  ['primary', 'primaryDark', 'secondary'].forEach((role) => {
    const replacement = preset[role];
    const sourceColors = entry.tokens[role];
    if (!replacement || !Array.isArray(sourceColors)) return;
    sourceColors.forEach((hex) => {
      recolored = recolored.split(hex).join(replacement);
    });
  });

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(recolored)}`;
}
