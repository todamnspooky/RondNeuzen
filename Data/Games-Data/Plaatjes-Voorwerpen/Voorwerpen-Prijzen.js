const voorwerpenPrijzenBank = Object.freeze([
  Object.freeze({
    id: 'bed',
    label: 'Bed',
    unit: 'per stuk',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 50, max: 250, step: 10 }),
      medium: Object.freeze({ min: 45, max: 350, step: 5 }),
      hard: Object.freeze({ min: 49.95, max: 599.95, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'klokkenbel',
    label: 'Klokkenbel',
    unit: 'per stuk',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 100, max: 300, step: 10 }),
      medium: Object.freeze({ min: 100, max: 400, step: 5 }),
      hard: Object.freeze({ min: 149.95, max: 599.95, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'kaas',
    label: 'Kaas',
    unit: 'per stuk (ca. 450g)',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 3, max: 8, step: 1 }),
      medium: Object.freeze({ min: 2.5, max: 8, step: 0.5 }),
      hard: Object.freeze({ min: 2.65, max: 7.95, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'laars',
    label: 'Laars',
    unit: 'per paar',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 25, max: 120, step: 5 }),
      medium: Object.freeze({ min: 25, max: 150, step: 1 }),
      hard: Object.freeze({ min: 24.95, max: 199.95, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'mes',
    label: 'Mes',
    unit: 'per stuk',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 5, max: 25, step: 1 }),
      medium: Object.freeze({ min: 5, max: 30, step: 0.5 }),
      hard: Object.freeze({ min: 4.95, max: 34.95, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'mok',
    label: 'Mok',
    unit: 'per stuk',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 2, max: 10, step: 1 }),
      medium: Object.freeze({ min: 1.5, max: 10, step: 0.5 }),
      hard: Object.freeze({ min: 1.45, max: 9.95, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'pan',
    label: 'Pan',
    unit: 'per stuk',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 6, max: 30, step: 1 }),
      medium: Object.freeze({ min: 6, max: 35, step: 0.5 }),
      hard: Object.freeze({ min: 5.95, max: 39.95, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'schoen',
    label: 'Schoen',
    unit: 'per paar',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 25, max: 120, step: 5 }),
      medium: Object.freeze({ min: 25, max: 130, step: 1 }),
      hard: Object.freeze({ min: 24.95, max: 149.95, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'sok',
    label: 'Sok',
    unit: 'per paar',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 2, max: 12, step: 1 }),
      medium: Object.freeze({ min: 2, max: 15, step: 0.5 }),
      hard: Object.freeze({ min: 1.95, max: 14.95, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'vork',
    label: 'Vork',
    unit: 'per stuk',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 1, max: 6, step: 1 }),
      medium: Object.freeze({ min: 1, max: 6, step: 0.5 }),
      hard: Object.freeze({ min: 1.25, max: 6.95, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'appel',
    label: 'Appel',
    unit: 'per stuk',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 0.5, max: 1, step: 0.5 }),
      medium: Object.freeze({ min: 0.3, max: 0.6, step: 0.1 }),
      hard: Object.freeze({ min: 0.3, max: 0.55, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'ijsje',
    label: 'IJsje',
    unit: 'per stuk',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 2, max: 4, step: 1 }),
      medium: Object.freeze({ min: 1.5, max: 3.5, step: 0.5 }),
      hard: Object.freeze({ min: 1.6, max: 3.5, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'kaars',
    label: 'Kaars',
    unit: 'per stuk',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 1, max: 10, step: 1 }),
      medium: Object.freeze({ min: 1, max: 10, step: 0.5 }),
      hard: Object.freeze({ min: 1.25, max: 9.95, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'kleren',
    label: 'Kleren',
    unit: 'per kledingstuk',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 20, max: 80, step: 5 }),
      medium: Object.freeze({ min: 20, max: 90, step: 1 }),
      hard: Object.freeze({ min: 19.95, max: 89.95, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'patatjes',
    label: 'Patatjes',
    unit: 'per portie',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 3, max: 5, step: 1 }),
      medium: Object.freeze({ min: 2.5, max: 5, step: 0.5 }),
      hard: Object.freeze({ min: 2.5, max: 5, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'peer',
    label: 'Peer',
    unit: 'per stuk',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 0.5, max: 1, step: 0.5 }),
      medium: Object.freeze({ min: 0.3, max: 0.6, step: 0.1 }),
      hard: Object.freeze({ min: 0.35, max: 0.6, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'roos',
    label: 'Roos',
    unit: 'per stuk',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 3, max: 5, step: 1 }),
      medium: Object.freeze({ min: 3.5, max: 5, step: 0.5 }),
      hard: Object.freeze({ min: 3.5, max: 4.95, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'sinaasappel',
    label: 'Sinaasappel',
    unit: 'per stuk',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 0.5, max: 1, step: 0.5 }),
      medium: Object.freeze({ min: 0.3, max: 0.5, step: 0.1 }),
      hard: Object.freeze({ min: 0.25, max: 0.5, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'tas',
    label: 'Tas',
    unit: 'per stuk',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 20, max: 100, step: 5 }),
      medium: Object.freeze({ min: 20, max: 150, step: 1 }),
      hard: Object.freeze({ min: 19.95, max: 149.95, step: 0.05 })
    })
  }),
  Object.freeze({
    id: 'vaas',
    label: 'Vaas',
    unit: 'per stuk',
    priceRanges: Object.freeze({
      easy: Object.freeze({ min: 3, max: 25, step: 1 }),
      medium: Object.freeze({ min: 3, max: 25, step: 0.5 }),
      hard: Object.freeze({ min: 2.95, max: 24.95, step: 0.05 })
    })
  })
]);

const voorwerpenPrijzenById = Object.freeze(
  voorwerpenPrijzenBank.reduce((map, entry) => {
    map[entry.id] = entry;
    return map;
  }, {})
);
