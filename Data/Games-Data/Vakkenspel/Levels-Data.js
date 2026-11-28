const levelBank = Object.freeze([
  Object.freeze({
    id: 'makkelijk-1',
    difficulty: 'easy',
    startDir: 'up',
    grid: Object.freeze([
      '...G',
      '.C..',
      '....',
      'S.C.'
    ]),
    walls: Object.freeze([
      '3,0-T',
      '1,2-B',
      '0,2-R'
    ])
  }),
  Object.freeze({
    id: 'makkelijk-2',
    difficulty: 'easy',
    startDir: 'up',
    grid: Object.freeze([
      'G...',
      '....',
      '....',
      '...S'
    ]),
    walls: Object.freeze([
      '2,3-T',
      '1,1-R',
      '1,1-B'
    ])
  }),
  Object.freeze({
    id: 'makkelijk-3',
    difficulty: 'easy',
    startDir: 'up',
    grid: Object.freeze([
      '...G',
      '....',
      '....',
      'S...'
    ]),
    walls: Object.freeze([
      '0,2-B',
      '0,3-B',
      '1,1-R',
      '1,2-R',
      '1,2-B',
      '1,3-B',
      '2,1-R',
      '2,2-R',
      '2,2-B',
      '2,3-B',
      '3,1-R',
      '3,2-R'
    ])
  }),
  Object.freeze({
    id: 'makkelijk-4',
    difficulty: 'easy',
    startDir: 'up',
    grid: Object.freeze([
      '...G',
      '....',
      '....',
      'S...'
    ]),
    walls: Object.freeze([
      '0,3-B',
      '1,2-R',
      '1,3-B',
      '2,2-R',
      '2,3-B'
    ])
  }),
  Object.freeze({
    id: 'gemiddeld-1',
    difficulty: 'medium',
    startDir: 'up',
    grid: Object.freeze([
      '.....G',
      '......',
      '......',
      '......',
      '......',
      'S.....'
    ]),
    walls: Object.freeze([
      '1,2-B',
      '1,3-B',
      '2,1-R',
      '2,2-R',
      '2,2-B',
      '2,3-R',
      '2,3-B',
      '3,1-R',
      '3,2-R',
      '3,2-B',
      '3,3-R',
      '3,3-B'
    ])
  }),
  Object.freeze({
    id: 'gemiddeld-2',
    difficulty: 'medium',
    startDir: 'up',
    grid: Object.freeze([
      '.....G',
      '......',
      '......',
      '......',
      '......',
      'S.....'
    ]),
    walls: Object.freeze([
      '0,5-B',
      '1,4-R',
      '1,5-B',
      '2,4-R',
      '2,5-B',
      '3,4-R',
      '3,5-B'
    ])
  }),
  Object.freeze({
    id: 'moeilijk-1',
    difficulty: 'hard',
    startDir: 'up',
    grid: Object.freeze([
      '.......G',
      '........',
      '........',
      '......EE',
      '......EE',
      '......EE',
      '........',
      'S.......'
    ]),
    walls: Object.freeze([
      '5,7-B'
    ])
  }),
  Object.freeze({
    id: 'moeilijk-2',
    difficulty: 'hard',
    startDir: 'up',
    grid: Object.freeze([
      'EE.....G',
      'EE......',
      'EE......',
      '........',
      '........',
      '........',
      '........',
      'S.......'
    ]),
    walls: Object.freeze([])
  })
]);
