const levelBank = Object.freeze([
  Object.freeze({
    id: 'makkelijk-1',
    difficulty: 'easy',
    startDir: 'up',
    grid: Object.freeze([
      '..#G',
      '.E#.',
      '###.',
      'S..C'
    ]),
    tiles: Object.freeze([
      'CCmM',
      'CCmM',
      'MMCM',
      'MMMM'
    ]),
    walls: Object.freeze([])
  }),
  Object.freeze({
    id: 'makkelijk-2',
    difficulty: 'easy',
    startDir: 'up',
    grid: Object.freeze([
      '#C.G',
      '#.#.',
      '#C#.',
      'S...'
    ]),
    tiles: Object.freeze([
      'CMMM',
      'CMCM',
      'CMCM',
      'MMMM'
    ]),
    walls: Object.freeze([])
  }),
  Object.freeze({
    id: 'makkelijk-3',
    difficulty: 'easy',
    startDir: 'up',
    grid: Object.freeze([
      '###G',
      '#..C',
      '#C#.',
      'S..C'
    ]),
    tiles: Object.freeze([
      'CCCM',
      'CMMM',
      'CMCM',
      'MMMM'
    ]),
    walls: Object.freeze([])
  }),
  Object.freeze({
    id: 'makkelijk-4',
    difficulty: 'easy',
    startDir: 'up',
    grid: Object.freeze([
      '##.G',
      '##C#',
      '.C.#',
      'S###'
    ]),
    tiles: Object.freeze([
      'CCLL',
      'CCLC',
      'LLLC',
      'LCCC'
    ]),
    walls: Object.freeze([])
  }),
  Object.freeze({
    id: 'makkelijk-5',
    difficulty: 'easy',
    startDir: 'up',
    grid: Object.freeze([
      'C..C',
      '.##.',
      '...S',
      'G###'
    ]),
    tiles: Object.freeze([
      'MMMM',
      'MCCM',
      'MMMM',
      'MCCC'
    ]),
    walls: Object.freeze([])
  }),
  Object.freeze({
    id: 'makkelijk-6',
    difficulty: 'easy',
    startDir: 'up',
    grid: Object.freeze([
      'G.##',
      '#C..',
      '#.#.',
      'SC.C'
    ]),
    tiles: Object.freeze([
      'RRNN',
      'NRRR',
      'NRNR',
      'RRRR'
    ]),
    walls: Object.freeze([])
  }),
  Object.freeze({
    id: 'makkelijk-7',
    difficulty: 'easy',
    startDir: 'up',
    animalHue: 'magic',
    grid: Object.freeze([
      '###G',
      '.C..',
      'C###',
      '.S##'
    ]),
    tiles: Object.freeze([
      'PPPP',
      'PPPP',
      'PPPP',
      'PPPP'
    ]),
    walls: Object.freeze([])
  }),
  Object.freeze({
    id: 'makkelijk-8',
    difficulty: 'easy',
    startDir: 'up',
    grid: Object.freeze([
      '.C.C',
      'C##.',
      '.G#.',
      '###S'
    ]),
    tiles: Object.freeze([
      'MMMM',
      'MMMM',
      'MMmM',
      'MMmM'
    ]),
    walls: Object.freeze([])
  }),
  Object.freeze({
    id: 'makkelijk-9',
    difficulty: 'easy',
    startDir: 'up',
    grid: Object.freeze([
      '####',
      'G.C.',
      'S.C.',
      '####'
    ]),
    tiles: Object.freeze([
      'MMMM',
      'MMMM',
      'MMMM',
      'MMMM'
    ]),
    walls: Object.freeze([
      '1,0-B',
      '1,1-B',
      '1,2-B'
    ])
  }),
  Object.freeze({
    id: 'makkelijk-10',
    difficulty: 'easy',
    startDir: 'up',
    grid: Object.freeze([
      'G.##',
      '#C.C',
      '###.',
      '###S'
    ]),
    tiles: Object.freeze([
      'LLCC',
      'CVLL',
      'CCCV',
      'CCCV'
    ]),
    walls: Object.freeze([])
  }),
  Object.freeze({
    id: 'gemiddeld-1',
    difficulty: 'medium',
    startDir: 'up',
    grid: Object.freeze([
      '######',
      '##.CS#',
      '##.###',
      '##C.E#',
      '###CG#',
      '######'
    ]),
    tiles: Object.freeze([
      'NNNNNN',
      'NNCCCN',
      'NNCNNN',
      'NNCCCN',
      'NNNCCN',
      'NNNNNN'
    ]),
    walls: Object.freeze([])
  }),
  Object.freeze({
    id: 'gemiddeld-2',
    difficulty: 'medium',
    startDir: 'up',
    animalHue: 'desert',
    grid: Object.freeze([
      '######',
      'S.C..#',
      '###C.#',
      '###E.#',
      'G...C#',
      '######'
    ]),
    tiles: Object.freeze([
      'DDDDDD',
      'DDDDDD',
      'DDDDDD',
      'DDDDDD',
      'DDDDDD',
      'DDDDDD'
    ]),
    walls: Object.freeze([])
  }),
  Object.freeze({
    id: 'gemiddeld-3',
    difficulty: 'medium',
    startDir: 'up',
    grid: Object.freeze([
      '##C..G',
      '##....',
      '##..E.',
      '##..#C',
      '##.###',
      'S.C..C'
    ]),
    tiles: Object.freeze([
      'TTLLLL',
      'TTLLLL',
      'TTLLLL',
      'TTLLTL',
      'TTLTTT',
      'LLLLLL'
    ]),
    walls: Object.freeze([])
  }),
  Object.freeze({
    id: 'gemiddeld-4',
    difficulty: 'medium',
    startDir: 'up',
    animalHue: 'winter',
    grid: Object.freeze([
      '######',
      '######',
      '...C##',
      '.....S',
      '..#...',
      'G.#E.C'
    ]),
    tiles: Object.freeze([
      'WWWWWW',
      'WWWWWW',
      'WWWWWW',
      'WWWWWW',
      'WWWWWW',
      'WWWWWW'
    ]),
    walls: Object.freeze([
      '2,3-B'
    ])
  }),
  Object.freeze({
    id: 'gemiddeld-5',
    difficulty: 'medium',
    startDir: 'up',
    animalHue: 'desert',
    grid: Object.freeze([
      '###SC#',
      '###..#',
      '##..E#',
      '##..C#',
      '##...#',
      '##G###'
    ]),
    tiles: Object.freeze([
      'DDDHHD',
      'DDDHHD',
      'DDHHHD',
      'DDHHHD',
      'DDHHHD',
      'DDHDDD'
    ]),
    walls: Object.freeze([])
  }),
  Object.freeze({
    id: 'gemiddeld-6',
    difficulty: 'medium',
    startDir: 'up',
    grid: Object.freeze([
      '.C.E.G',
      '.###.C',
      '..C#..',
      'S.....',
      '######',
      '######'
    ]),
    tiles: Object.freeze([
      'RRRRRR',
      'RNNNRR',
      'RRRNRR',
      'RRRRRR',
      'NNNNNN',
      'NNNNNN'
    ]),
    walls: Object.freeze([])
  }),
  Object.freeze({
    id: 'gemiddeld-7',
    difficulty: 'medium',
    startDir: 'up',
    grid: Object.freeze([
      '######',
      '######',
      'GE.C.S',
      'C..#..',
      '...#..',
      '...C..'
    ]),
    tiles: Object.freeze([
      'OOOOOO',
      'OOOOOO',
      'MMMMMM',
      'MMMOMM',
      'MMMOMM',
      'MMMMMM'
    ]),
    walls: Object.freeze([])
  }),
  Object.freeze({
    id: 'gemiddeld-8',
    difficulty: 'medium',
    startDir: 'up',
    animalHue: 'desert',
    grid: Object.freeze([
      '##S###',
      '##...#',
      '##.C.#',
      '##...E',
      '##...C',
      '##C..G'
    ]),
    tiles: Object.freeze([
      'mmHmmm',
      'mmHHHm',
      'mmHHHm',
      'mmHHHH',
      'mmHHHH',
      'mmHHHH'
    ]),
    walls: Object.freeze([
      '1,2-B',
      '1,4-B',
      '3,3-B',
      '3,4-B'
    ])
  }),
  Object.freeze({
    id: 'gemiddeld-9',
    difficulty: 'medium',
    startDir: 'up',
    animalHue: 'night',
    grid: Object.freeze([
      '###C##',
      '###..C',
      'S.C.E.',
      '..E..G',
      '..#.##',
      '....##'
    ]),
    tiles: Object.freeze([
      'NNNNNN',
      'NNNNNN',
      'NNNNNN',
      'NNNNNN',
      'NNNNNN',
      'NNNNNN'
    ]),
    walls: Object.freeze([])
  }),
  Object.freeze({
    id: 'gemiddeld-10',
    difficulty: 'medium',
    startDir: 'up',
    grid: Object.freeze([
      '.C...G',
      '.#.##.',
      '.#.E#.',
      '.#C.#.',
      '.##.C.',
      'S....E'
    ]),
    tiles: Object.freeze([
      'MMMMMM',
      'MJMJJM',
      'MJMMJM',
      'MJMMJM',
      'MJJMMM',
      'MMMMMM'
    ]),
    walls: Object.freeze([])
  }),
  Object.freeze({
    id: 'moeilijk-1',
    difficulty: 'hard',
    startDir: 'up',
    grid: Object.freeze([
      'G#CE.K',
      '.....E',
      '..EC..',
      'C....S',
      '######',
      '######'
    ]),
    tiles: Object.freeze([
      'CQCCCC',
      'CCCCCC',
      'CCCCCC',
      'CCCCCC',
      'QQQQQQ',
      'QQQQQQ'
    ]),
    walls: Object.freeze([
      '0,3-R',
      '1,2-B',
      '1,3-B',
      '2,3-R'
    ]),
    doors: Object.freeze([
      '0,0-B'
    ])
  }),
  Object.freeze({
    id: 'moeilijk-2',
    difficulty: 'hard',
    startDir: 'up',
    animalHue: 'magic',
    grid: Object.freeze([
      '#KCECE',
      '##.C..',
      '###...',
      '###...',
      '....#.',
      'S.EC#G'
    ]),
    tiles: Object.freeze([
      'PPPPPP',
      'PPPPPP',
      'PPPPPP',
      'PPPPPP',
      'PPPPPP',
      'PPPPPP'
    ]),
    walls: Object.freeze([
      '0,4-R',
      '1,3-B',
      '1,4-B'
    ]),
    doors: Object.freeze([
      '3,5-B'
    ])
  }),
  Object.freeze({
    id: 'moeilijk-3',
    difficulty: 'hard',
    startDir: 'up',
    grid: Object.freeze([
      'CE.C#G',
      '......',
      '#ECCE#',
      '#....#',
      '#...K#',
      '#S..E#'
    ]),
    tiles: Object.freeze([
      'NNNNTN',
      'NNNNNN',
      'TNNNNT',
      'TNNNNT',
      'TNNNNT',
      'TNNNNT'
    ]),
    walls: Object.freeze([
      '0,3-B',
      '1,1-B',
      '1,4-B',
      '3,2-B',
      '3,3-B',
      '4,2-R'
    ]),
    doors: Object.freeze([
      '1,4-R'
    ])
  }),
  Object.freeze({
    id: 'moeilijk-4',
    difficulty: 'hard',
    startDir: 'up',
    grid: Object.freeze([
      '##K.##',
      '##E.##',
      'C....S',
      'GEC..C',
      '##.E##',
      '##.C##'
    ]),
    tiles: Object.freeze([
      'MMLLMM',
      'MMLLMM',
      'LLLLLL',
      'LLLLLL',
      'MMLLMM',
      'MMLLMM'
    ]),
    walls: Object.freeze([
      '3,0-R'
    ]),
    doors: Object.freeze([
      '2,0-B',
      '3,2-B'
    ])
  }),
  Object.freeze({
    id: 'moeilijk-5',
    difficulty: 'hard',
    startDir: 'up',
    animalHue: 'winter',
    grid: Object.freeze([
      '##..G#',
      '##EC..',
      'KECECE',
      '......',
      'S...##',
      '######'
    ]),
    tiles: Object.freeze([
      'CCWWWC',
      'CCWWWW',
      'WWWWWW',
      'WWWWWW',
      'WWWWCC',
      'CCCCCC'
    ]),
    walls: Object.freeze([
      '0,4-B',
      '1,2-B',
      '1,3-B',
      '2,3-R',
      '3,0-B',
      '3,2-B'
    ]),
    doors: Object.freeze([
      '0,3-R'
    ])
  }),
  Object.freeze({
    id: 'moeilijk-6',
    difficulty: 'hard',
    startDir: 'up',
    grid: Object.freeze([
      'C.C##G',
      '.E....',
      '...CEC',
      '##.###',
      '...#K#',
      'SE...E'
    ]),
    tiles: Object.freeze([
      'VVVCCV',
      'VVVVVV',
      'VVVVVV',
      'CCVCCC',
      'VVVCVC',
      'VVVVVV'
    ]),
    walls: Object.freeze([]),
    doors: Object.freeze([
      '3,2-B'
    ])
  }),
  Object.freeze({
    id: 'moeilijk-7',
    difficulty: 'hard',
    startDir: 'up',
    animalHue: 'magic',
    grid: Object.freeze([
      'ECCE.K',
      '.....E',
      '...E.C',
      'C...C.',
      '.G.EC.',
      'S.....'
    ]),
    tiles: Object.freeze([
      'LLLLLL',
      'LLLLLL',
      'LLLLLL',
      'LLLLLL',
      'LLLLLL',
      'LLLLLL'
    ]),
    walls: Object.freeze([
      '2,1-B',
      '2,3-B',
      '2,4-B',
      '3,0-R',
      '3,4-R',
      '4,0-R',
      '4,1-B',
      '4,2-B',
      '4,3-B',
      '4,4-R',
      '4,4-B'
    ]),
    doors: Object.freeze([
      '2,2-B'
    ])
  }),
  Object.freeze({
    id: 'moeilijk-8',
    difficulty: 'hard',
    startDir: 'up',
    grid: Object.freeze([
      'E.C.EG',
      'C.E.C.',
      'S...EC',
      '##E.C.',
      '##C.E.',
      '##E.CK'
    ]),
    tiles: Object.freeze([
      'MMMMMM',
      'MMMMMM',
      'MMMMMM',
      'OOMMMM',
      'OOMMMM',
      'OOMMMM'
    ]),
    walls: Object.freeze([
      '1,1-B',
      '1,2-B',
      '1,3-B',
      '1,4-B',
      '1,5-B'
    ]),
    doors: Object.freeze([
      '1,0-B'
    ])
  }),
  Object.freeze({
    id: 'moeilijk-9',
    difficulty: 'hard',
    startDir: 'up',
    grid: Object.freeze([
      'ECE##G',
      '......',
      'KE....',
      'E..E.C',
      '...C.E',
      'S..E.C'
    ]),
    tiles: Object.freeze([
      'CCCCCC',
      'CCCCCC',
      'CCCCCC',
      'CCCCCC',
      'CCCCCC',
      'CCCCCC'
    ]),
    walls: Object.freeze([
      '2,3-B',
      '2,4-B',
      '3,2-R',
      '4,2-R',
      '5,2-R'
    ]),
    doors: Object.freeze([
      '0,1-B',
      '0,5-B',
      '2,5-B'
    ])
  }),
  Object.freeze({
    id: 'moeilijk-10',
    difficulty: 'hard',
    startDir: 'up',
    animalHue: 'night',
    grid: Object.freeze([
      'G..ECE',
      '##.C.C',
      '##CE.E',
      '##....',
      'CE..E.',
      'S..EK.'
    ]),
    tiles: Object.freeze([
      'NNNNNN',
      'WWNNNN',
      'WWNNNN',
      'WWNNNN',
      'NNNNNN',
      'NNNNNN'
    ]),
    walls: Object.freeze([]),
    doors: Object.freeze([
      '0,1-R'
    ])
  }),
  Object.freeze({
    id: 'expert-1',
    difficulty: 'expert',
    startDir: 'up',
    grid: Object.freeze([
      '#E......',
      'E.CE.EE.',
      '..E..CC.',
      'CEK.EGEE',
      '.....C.S',
      'PE......',
      '.E.EECEC',
      '.C.EECET'
    ]),
    tiles: Object.freeze([
      '.MMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM'
    ]),
    walls: Object.freeze([
      '1,2-R',
      '1,4-R',
      '2,2-R',
      '2,4-R',
      '3,2-R',
      '3,4-R',
      '3,5-B',
      '3,6-B',
      '3,7-B',
      '4,0-B',
      '4,1-B',
      '4,2-R',
      '4,2-B',
      '4,5-B',
      '4,6-B',
      '4,7-B',
      '5,3-R',
      '6,3-R',
      '7,3-R'
    ]),
    doors: Object.freeze([
      '0,4-R:3',
      '4,3-B',
      '4,4-B:2'
    ])
  }),
  Object.freeze({
    id: 'expert-2',
    difficulty: 'expert',
    startDir: 'up',
    grid: Object.freeze([
      'EME.ECEG',
      '..C.....',
      '.E.E.ECE',
      'B..C....',
      'E.E.E.ET',
      'K.C.R.C.',
      '#E.E.E..',
      'S.......'
    ]),
    tiles: Object.freeze([
      'VVVVVVVV',
      'VVVVVVVV',
      'VVVVVVVV',
      'VVVVVVVV',
      'VVVVVVVV',
      'VVVVVVVV',
      '.VVVVVVV',
      'VVVVVVVV'
    ]),
    walls: Object.freeze([
      '0,0-R',
      '0,1-R',
      '0,6-R',
      '2,0-B',
      '3,0-B',
      '4,0-B',
      '4,4-B',
      '4,6-R',
      '4,7-B',
      '5,3-R',
      '5,4-R'
    ]),
    doors: Object.freeze([
      '0,1-B:1',
      '0,7-B:5',
      '3,0-R:3',
      '3,7-B:4',
      '5,4-B'
    ])
  }),
  Object.freeze({
    id: 'expert-3',
    difficulty: 'expert',
    startDir: 'up',
    grid: Object.freeze([
      'EC.CM...',
      'CE.EC.ET',
      '....E..E',
      '.EE....S',
      '..EECEPC',
      'ECE...E.',
      '..E.E...',
      '....CE.G'
    ]),
    tiles: Object.freeze([
      'PPPPPPPP',
      'PPPPPPPP',
      'PPPPPPPP',
      'PPPPPPPP',
      'PPPPPPPP',
      'PPPPPPPP',
      'PPPPPPPP',
      'PPPPPPPP'
    ]),
    walls: Object.freeze([
      '0,3-R',
      '0,4-B',
      '3,1-B',
      '3,2-B',
      '3,3-B',
      '3,4-B',
      '3,5-R',
      '3,5-B',
      '3,6-B',
      '3,7-B',
      '6,1-B',
      '6,7-B'
    ]),
    doors: Object.freeze([
      '0,4-R:2',
      '3,0-B:3',
      '7,6-R:5'
    ])
  }),
  Object.freeze({
    id: 'expert-4',
    difficulty: 'expert',
    startDir: 'up',
    grid: Object.freeze([
      'PE.C.CEP',
      'C..E.EEC',
      'EE..S...',
      'C..CCE.E',
      '.EEEG...',
      '......EC',
      'EE..E..E',
      'PC.E.ECP'
    ]),
    tiles: Object.freeze([
      'DDDDDDDD',
      'DDDDDDDD',
      'DDDDDDDD',
      'DDDDDDDD',
      'DDDDDDDD',
      'DDDDDDDD',
      'DDDDDDDD',
      'DDDDDDDD'
    ]),
    walls: Object.freeze([
      '1,3-R',
      '2,3-R',
      '2,4-B',
      '3,2-R',
      '3,4-R',
      '4,2-R',
      '4,3-B',
      '4,4-R',
      '4,4-B',
      '5,2-B',
      '6,1-R'
    ]),
    doors: Object.freeze([
      '2,3-B:2'
    ])
  }),
  Object.freeze({
    id: 'expert-5',
    difficulty: 'expert',
    startDir: 'up',
    grid: Object.freeze([
      'KP...E.G',
      '.C.E...E',
      '..CE...M',
      'E.EC.E.B',
      'C..E.C.E',
      '.E...E.C',
      '..CE.C.K',
      'S.TPCEEE'
    ]),
    tiles: Object.freeze([
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM'
    ]),
    walls: Object.freeze([
      '0,1-R',
      '1,1-R',
      '1,1-B',
      '1,3-B',
      '1,4-B',
      '1,5-B',
      '1,6-B',
      '1,7-B',
      '2,7-B',
      '5,7-B',
      '6,2-B',
      '6,3-B',
      '6,5-R',
      '7,3-R',
      '7,5-R'
    ]),
    doors: Object.freeze([
      '1,0-B:3',
      '1,2-B',
      '2,6-R:2',
      '5,6-B:5',
      '7,1-R:1'
    ])
  }),
  Object.freeze({
    id: 'expert-6',
    difficulty: 'expert',
    startDir: 'up',
    grid: Object.freeze([
      'RE..C.BG',
      '...E.E..',
      'CE.C..CE',
      '..E..EEB',
      'E..E..C.',
      '.E.C.EER',
      'S..C...E',
      'KEE.TECR'
    ]),
    tiles: Object.freeze([
      'NNNNNNNN',
      'NNNNNNNN',
      'NNNNNNNN',
      'NNNNNNNN',
      'NNNNNNNN',
      'NNNNNNNN',
      'NNNNNNNN',
      'NNNNNNNN'
    ]),
    walls: Object.freeze([
      '0,6-R',
      '2,3-R',
      '5,3-B',
      '5,6-R',
      '5,7-B',
      '6,4-B',
      '7,0-R',
      '7,2-R',
      '7,4-R'
    ]),
    doors: Object.freeze([
      '0,7-B',
      '4,7-B:3',
      '6,0-B:4',
      '6,3-B:1'
    ])
  }),
  Object.freeze({
    id: 'expert-7',
    difficulty: 'expert',
    startDir: 'up',
    grid: Object.freeze([
      '.C...E.G',
      'TE.C.ECE',
      'EC.E....',
      '..EME...',
      'KEC.CE..',
      'K..E.ME.',
      '..EM.EK.',
      'SE#EC..C'
    ]),
    tiles: Object.freeze([
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MM.MMMMM'
    ]),
    walls: Object.freeze([
      '0,3-B',
      '1,3-R',
      '2,5-R',
      '2,6-B',
      '3,7-B',
      '4,0-B',
      '5,0-R'
    ]),
    doors: Object.freeze([
      '0,3-R:5',
      '2,7-B',
      '5,0-B:3'
    ])
  }),
  Object.freeze({
    id: 'expert-8',
    difficulty: 'expert',
    startDir: 'up',
    grid: Object.freeze([
      '.......E',
      '.EEEM..G',
      '....E..E',
      '..E..TCK',
      '...E..E#',
      '.EC.E..E',
      '.ME..E..',
      'S....CE.'
    ]),
    tiles: Object.freeze([
      'LLLLLLLL',
      'LLLLLLLL',
      'LLLLLLLL',
      'LLLLLLLL',
      'LLLLLLL.',
      'LLLLLLLL',
      'LLLLLLLL',
      'LLLLLLLL'
    ]),
    walls: Object.freeze([
      '0,5-B',
      '1,5-R',
      '1,6-B',
      '1,7-B',
      '2,0-R',
      '2,5-B',
      '3,0-R',
      '3,4-R',
      '3,5-R',
      '4,0-R',
      '6,3-B'
    ]),
    doors: Object.freeze([
      '0,5-R',
      '2,5-R:3',
      '3,5-B:5'
    ])
  }),
  Object.freeze({
    id: 'expert-9',
    difficulty: 'expert',
    startDir: 'up',
    grid: Object.freeze([
      'M.EEC.CG',
      'EC.E.ER#',
      'RE.....E',
      '.CEBECER',
      '.E......',
      '..CE.E.E',
      '.EE.CE.C',
      'S.C.RKCT'
    ]),
    tiles: Object.freeze([
      'MMMMMMMM',
      'MMMMMMM.',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM',
      'MMMMMMMM'
    ]),
    walls: Object.freeze([
      '0,5-B',
      '0,6-B',
      '1,5-R',
      '6,4-B',
      '6,5-B',
      '6,7-B',
      '7,4-R'
    ]),
    doors: Object.freeze([
      '0,4-R:4',
      '1,6-B',
      '2,0-B:5',
      '2,2-R:3',
      '3,7-B:3',
      '7,3-R',
      '7,5-R:5',
      '7,6-R:1'
    ])
  }),
  Object.freeze({
    id: 'expert-10',
    difficulty: 'expert',
    startDir: 'up',
    grid: Object.freeze([
      'EC..EMEG',
      'T.E.C.E.',
      'EEC.EPE.',
      'EBE.EEE.',
      'C..C....',
      'EREKEKE.',
      'CERETEC.',
      'S......E'
    ]),
    tiles: Object.freeze([
      'NNNNNNNN',
      'NNNNNNNN',
      'NNNNNNNN',
      'NNNNNNNN',
      'NNNNNNNN',
      'NNNNNNNN',
      'NNNNNNNN',
      'NNNNNNNN'
    ]),
    walls: Object.freeze([
      '0,0-B',
      '0,4-R',
      '0,5-R',
      '0,6-R',
      '1,0-B',
      '1,6-R',
      '2,1-B',
      '2,4-R',
      '2,5-R',
      '2,5-B',
      '2,6-R',
      '3,0-R',
      '3,1-R',
      '3,6-R',
      '5,0-R',
      '5,1-R',
      '5,1-B',
      '5,2-R',
      '5,2-B',
      '5,3-R',
      '5,3-B',
      '5,4-R',
      '5,4-B',
      '5,5-R',
      '5,5-B',
      '6,1-R',
      '6,2-R',
      '6,3-R',
      '6,4-R'
    ]),
    doors: Object.freeze([
      '0,5-B:2',
      '0,7-B:4',
      '1,0-R:1',
      '1,7-B:2',
      '2,7-B:3',
      '3,1-B:5',
      '3,7-B:5',
      '4,1-B:2',
      '4,3-B:3',
      '4,5-B:2',
      '6,2-B',
      '6,4-B:5'
    ])
  })
]);
