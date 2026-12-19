const muntenBank = Object.freeze([
  Object.freeze({
    id: 'munt-001',
    type: 'munt',
    valueCents: 1,
    valueEuro: 0.01,
    label: '1 cent',
    diameterMm: 16.25,
    image: 'Data/Games-Data/Geldspel/munt-001.webp'
  }),
  Object.freeze({
    id: 'munt-002',
    type: 'munt',
    valueCents: 2,
    valueEuro: 0.02,
    label: '2 cent',
    diameterMm: 18.75,
    image: 'Data/Games-Data/Geldspel/munt-002.webp'
  }),
  Object.freeze({
    id: 'munt-005',
    type: 'munt',
    valueCents: 5,
    valueEuro: 0.05,
    label: '5 cent',
    diameterMm: 21.25,
    image: 'Data/Games-Data/Geldspel/munt-005.webp'
  }),
  Object.freeze({
    id: 'munt-010',
    type: 'munt',
    valueCents: 10,
    valueEuro: 0.1,
    label: '10 cent',
    diameterMm: 19.75,
    image: 'Data/Games-Data/Geldspel/munt-010.webp'
  }),
  Object.freeze({
    id: 'munt-020',
    type: 'munt',
    valueCents: 20,
    valueEuro: 0.2,
    label: '20 cent',
    diameterMm: 22.25,
    image: 'Data/Games-Data/Geldspel/munt-020.webp'
  }),
  Object.freeze({
    id: 'munt-050',
    type: 'munt',
    valueCents: 50,
    valueEuro: 0.5,
    label: '50 cent',
    diameterMm: 24.25,
    image: 'Data/Games-Data/Geldspel/munt-050.webp'
  }),
  Object.freeze({
    id: 'munt-100',
    type: 'munt',
    valueCents: 100,
    valueEuro: 1,
    label: '1 euro',
    diameterMm: 23.25,
    image: 'Data/Games-Data/Geldspel/munt-100.webp'
  }),
  Object.freeze({
    id: 'munt-200',
    type: 'munt',
    valueCents: 200,
    valueEuro: 2,
    label: '2 euro',
    diameterMm: 25.75,
    image: 'Data/Games-Data/Geldspel/munt-200.webp'
  })
]);

const biljettenBank = Object.freeze([
  Object.freeze({
    id: 'biljet-005',
    type: 'biljet',
    valueCents: 500,
    valueEuro: 5,
    label: '5 euro',
    image: 'Data/Games-Data/Geldspel/biljet-005-voorkant.webp',
    achterkant: 'Data/Games-Data/Geldspel/biljet-005-achterkant.webp'
  }),
  Object.freeze({
    id: 'biljet-010',
    type: 'biljet',
    valueCents: 1000,
    valueEuro: 10,
    label: '10 euro',
    image: 'Data/Games-Data/Geldspel/biljet-010-voorkant.webp',
    achterkant: 'Data/Games-Data/Geldspel/biljet-010-achterkant.webp'
  }),
  Object.freeze({
    id: 'biljet-020',
    type: 'biljet',
    valueCents: 2000,
    valueEuro: 20,
    label: '20 euro',
    image: 'Data/Games-Data/Geldspel/biljet-020-voorkant.webp',
    achterkant: 'Data/Games-Data/Geldspel/biljet-020-achterkant.webp'
  }),
  Object.freeze({
    id: 'biljet-050',
    type: 'biljet',
    valueCents: 5000,
    valueEuro: 50,
    label: '50 euro',
    image: 'Data/Games-Data/Geldspel/biljet-050-voorkant.webp',
    achterkant: 'Data/Games-Data/Geldspel/biljet-050-achterkant.webp'
  }),
  Object.freeze({
    id: 'biljet-100',
    type: 'biljet',
    valueCents: 10000,
    valueEuro: 100,
    label: '100 euro',
    image: 'Data/Games-Data/Geldspel/biljet-100-voorkant.webp',
    achterkant: 'Data/Games-Data/Geldspel/biljet-100-achterkant.webp'
  }),
  Object.freeze({
    id: 'biljet-200',
    type: 'biljet',
    valueCents: 20000,
    valueEuro: 200,
    label: '200 euro',
    image: 'Data/Games-Data/Geldspel/biljet-200-voorkant.webp',
    achterkant: 'Data/Games-Data/Geldspel/biljet-200-achterkant.webp'
  })
]);

const geldBank = Object.freeze([...muntenBank, ...biljettenBank]);

const geldById = Object.freeze(
  geldBank.reduce((map, entry) => {
    map[entry.id] = entry;
    return map;
  }, {})
);
