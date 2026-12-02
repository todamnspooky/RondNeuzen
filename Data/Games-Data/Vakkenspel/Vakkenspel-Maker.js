// =========================================================================
// Publieke Level-Maker (max 5 eigen levels achter elkaar spelen)
// =========================================================================
const MAX_CUSTOM_LEVELS = 5;
const CUSTOM_STORAGE_KEY = 'vakkenspel_custom_levels_v1';
const openLevelMakerButton = document.querySelector('#open-level-maker');
const levelMakerSection = document.querySelector('#level-maker');
const makerControlLabel = document.querySelector('#maker-control-label');
const makerTabsEl = document.querySelector('#maker-tabs');
const makerAddBtn = document.querySelector('#maker-add-level');
const makerBoardEl = document.querySelector('#maker-board');
const makerStatusEl = document.querySelector('#maker-status');
const makerPlayBtn = document.querySelector('#maker-play');
const makerClearBtn = document.querySelector('#maker-clear');
const makerClearAllBtn = document.querySelector('#maker-clear-all');
const backFromMakerBtn = document.querySelector('#back-from-maker');
const makerSizeBtns = [...document.querySelectorAll('[data-maker-size]')];
const makerToolBtns = [...document.querySelectorAll('[data-maker-tool]')];
const makerColorDots = [...document.querySelectorAll('[data-maker-color]')];
const makerToolCoin = document.querySelector('#maker-tool-coin');
const makerToolKey = document.querySelector('#maker-tool-key');
const makerToolDoor = document.querySelector('#maker-tool-door');
const makerToolEnemy = document.querySelector('#maker-tool-enemy');
const makerToolStart = document.querySelector('#maker-tool-start');
const makerToolGoal = document.querySelector('#maker-tool-goal');
const makerToolErase = document.querySelector('#maker-tool-erase');

const MAKER_OPP = {
  T: { dr: -1, dc: 0, side: 'B' },
  R: { dr: 0, dc: 1, side: 'L' },
  B: { dr: 1, dc: 0, side: 'T' },
  L: { dr: 0, dc: -1, side: 'R' }
};

function createBlankBoardState(size = 6) {
  const grid = Array.from({ length: size }, () => Array(size).fill('.'));
  grid[size - 1][0] = 'S';
  grid[0][size - 1] = 'G';
  return {
    size,
    grid,
    walls: new Set(),
    doors: new Set(),
    doorColors: new Map()
  };
}

function applyBoardStateToDraft(draft, state) {
  draft.size = state.size;
  draft.grid = state.grid;
  draft.walls = state.walls;
  draft.doors = state.doors;
  draft.doorColors = state.doorColors;
  draft._previewAngle = state._previewAngle;
}

function createBlankMakerDraft(size = 6) {
  const initial = createBlankBoardState(size);
  const draft = { bySize: { [size]: initial } };
  applyBoardStateToDraft(draft, initial);
  return draft;
}

function switchMakerDraftSize(draft, newSize) {
  if (!draft.bySize) draft.bySize = {};
  draft.bySize[draft.size] = {
    size: draft.size,
    grid: draft.grid,
    walls: draft.walls,
    doors: draft.doors,
    doorColors: draft.doorColors,
    _previewAngle: draft._previewAngle
  };
  const next = draft.bySize[newSize] || createBlankBoardState(newSize);
  draft.bySize[newSize] = next;
  applyBoardStateToDraft(draft, next);
}

function setMakerEdge(edgeSet, size, r, c, side, value) {
  const key = `${r},${c}-${side}`;
  const opp = MAKER_OPP[side];
  const nr = r + opp.dr;
  const nc = c + opp.dc;
  const oppKey = `${nr},${nc}-${opp.side}`;
  if (value) {
    edgeSet.add(key);
    if (nr >= 0 && nr < size && nc >= 0 && nc < size) edgeSet.add(oppKey);
  } else {
    edgeSet.delete(key);
    if (nr >= 0 && nr < size && nc >= 0 && nc < size) edgeSet.delete(oppKey);
  }
}

function canonicalEdgesFromSet(edgeSet, size) {
  const out = [];
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (c < size - 1 && edgeSet.has(`${r},${c}-R`)) out.push(`${r},${c}-R`);
      if (r < size - 1 && edgeSet.has(`${r},${c}-B`)) out.push(`${r},${c}-B`);
    }
  }
  return out;
}

function serializeMakerDraft(draft, idx) {
  const canonicalDoors = canonicalEdgesFromSet(draft.doors, draft.size).map((edge) => {
    const col = draft.doorColors.get(edge) || 0;
    return col > 0 ? `${edge}:${col}` : edge;
  });
  return {
    id: `eigen-${idx + 1}`,
    difficulty: draft.size === 4 ? 'easy' : (draft.size === 8 ? 'expert' : 'medium'),
    startDir: 'up',
    grid: draft.grid.map((row) => row.join('')),
    walls: canonicalEdgesFromSet(draft.walls, draft.size),
    doors: canonicalDoors
  };
}

function deserializeBoardState(lvl, migrateLegacyBoxed = false) {
  const rawSize = Array.isArray(lvl?.grid) ? lvl.grid.length : 6;
  const size = (rawSize === 4 || rawSize === 6 || rawSize === 8) ? rawSize : 6;
  const grid = (lvl?.grid && lvl.grid.length === size)
    ? lvl.grid.map((row) => String(row).padEnd(size, '.').slice(0, size).split(''))
    : createBlankBoardState(size).grid;
  const walls = buildWallsSet(lvl?.walls || [], size);
  const doorColors = new Map();
  const parsedDoorEdges = (lvl?.doors || []).map((token) => {
    const { edge, color } = parseDoorToken(token);
    if (color > 0) doorColors.set(edge, color);
    return edge;
  });
  const doors = buildWallsSet(parsedDoorEdges, size);
  // Alleen v1-opslag zonder versievlag eenmalig migreren van 4-muren-blokken naar '#'
  if (migrateLegacyBoxed) {
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        if (grid[r][c] === '.' && isCellFullyBoxed(r, c, size, walls)) {
          grid[r][c] = '#';
        }
      }
    }
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        if (grid[r][c] === '#') {
          ['T', 'R', 'B', 'L'].forEach((s) => {
            setMakerEdge(walls, size, r, c, s, false);
            setMakerEdge(doors, size, r, c, s, false);
          });
        }
      }
    }
  }
  return { size, grid, walls, doors, doorColors };
}

function deserializeMakerDraft(entry) {
  const isLegacy = !(entry && Number(entry.v) >= 2);
  if (entry && entry.boards && typeof entry.boards === 'object') {
    const bySize = {};
    [4, 6, 8].forEach((sz) => {
      if (entry.boards[sz]) bySize[sz] = deserializeBoardState(entry.boards[sz], isLegacy);
    });
    const activeSize = (entry.activeSize === 4 || entry.activeSize === 6 || entry.activeSize === 8)
      ? entry.activeSize
      : 6;
    if (!bySize[activeSize]) bySize[activeSize] = createBlankBoardState(activeSize);
    const draft = { bySize };
    applyBoardStateToDraft(draft, bySize[activeSize]);
    return draft;
  }
  const state = deserializeBoardState(entry, isLegacy);
  const draft = { bySize: { [state.size]: state } };
  applyBoardStateToDraft(draft, state);
  return draft;
}

let makerDrafts = [createBlankMakerDraft(6)];
let activeMakerIndex = 0;
let activeMakerTool = 'fill';
let activeMakerColor = 0;

function loadSavedMakerDrafts() {
  try {
    const raw = localStorage.getItem(CUSTOM_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      makerDrafts = parsed.slice(0, MAX_CUSTOM_LEVELS).map(deserializeMakerDraft);
      activeMakerIndex = 0;
    }
  } catch (err) {
    // Negeer opslagfouten
  }
}

function saveMakerDrafts() {
  try {
    const serialized = makerDrafts.map((d, i) => {
      if (!d.bySize) d.bySize = {};
      d.bySize[d.size] = {
        size: d.size,
        grid: d.grid,
        walls: d.walls,
        doors: d.doors,
        doorColors: d.doorColors,
        _previewAngle: d._previewAngle
      };
      const boards = {};
      Object.keys(d.bySize).forEach((sz) => {
        boards[sz] = serializeMakerDraft(d.bySize[sz], i);
      });
      return { v: 2, activeSize: d.size, boards };
    });
    localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(serialized));
  } catch (err) {
    // Negeer opslagfouten
  }
}

loadSavedMakerDrafts();

function toggleMakerDoor(draft, r, c, side) {
  const edge = `${r},${c}-${side}`;
  setMakerEdge(draft.walls, draft.size, r, c, side, false);
  const hasDoor = draft.doors.has(edge);
  const curColor = draft.doorColors.get(edge) || 0;
  if (hasDoor && curColor === activeMakerColor) {
    setMakerEdge(draft.doors, draft.size, r, c, side, false);
    draft.doorColors.delete(edge);
  } else {
    setMakerEdge(draft.doors, draft.size, r, c, side, true);
    if (activeMakerColor > 0) draft.doorColors.set(edge, activeMakerColor);
    else draft.doorColors.delete(edge);
  }
}

function handleMakerCellClick(r, c) {
  const draft = makerDrafts[activeMakerIndex];
  const size = draft.size;
  const cur = draft.grid[r][c];

  if (activeMakerTool === 'start') {
    if (cur === 'G') return;
    for (let rr = 0; rr < size; rr += 1) {
      for (let cc = 0; cc < size; cc += 1) {
        if (draft.grid[rr][cc] === 'S') draft.grid[rr][cc] = '.';
      }
    }
    draft.grid[r][c] = 'S';
  } else if (activeMakerTool === 'goal') {
    if (cur === 'S') return;
    for (let rr = 0; rr < size; rr += 1) {
      for (let cc = 0; cc < size; cc += 1) {
        if (draft.grid[rr][cc] === 'G') draft.grid[rr][cc] = '.';
      }
    }
    draft.grid[r][c] = 'G';
  } else if (activeMakerTool === 'enemy') {
    if (cur === 'S' || cur === 'G') return;
    draft.grid[r][c] = cur === 'E' ? '.' : 'E';
  } else if (activeMakerTool === 'coin') {
    if (cur === 'S' || cur === 'G') return;
    draft.grid[r][c] = cur === 'C' ? '.' : 'C';
  } else if (activeMakerTool === 'key') {
    if (cur === 'S' || cur === 'G') return;
    const targetChar = KEY_CHARS[activeMakerColor] || 'K';
    draft.grid[r][c] = cur === targetChar ? '.' : targetChar;
  } else if (activeMakerTool === 'fill') {
    if (cur === 'S' || cur === 'G') return;
    if (cur === '#') {
      draft.grid[r][c] = '.';
    } else {
      draft.grid[r][c] = '#';
      ['T', 'R', 'B', 'L'].forEach((s) => {
        setMakerEdge(draft.walls, size, r, c, s, false);
        setMakerEdge(draft.doors, size, r, c, s, false);
      });
      draft.doorColors.delete(`${r},${c}-R`);
      draft.doorColors.delete(`${r},${c}-B`);
      draft.doorColors.delete(`${r - 1},${c}-B`);
      draft.doorColors.delete(`${r},${c - 1}-R`);
    }
  } else if (activeMakerTool === 'erase') {
    if (cur === 'E' || cur === 'C' || cur === '#' || getKeyColorIndex(cur) !== -1) draft.grid[r][c] = '.';
    ['T', 'R', 'B', 'L'].forEach((s) => {
      setMakerEdge(draft.walls, size, r, c, s, false);
      setMakerEdge(draft.doors, size, r, c, s, false);
    });
    draft.doorColors.delete(`${r},${c}-R`);
    draft.doorColors.delete(`${r},${c}-B`);
    draft.doorColors.delete(`${r - 1},${c}-B`);
    draft.doorColors.delete(`${r},${c - 1}-R`);
  }

  saveMakerDrafts();
  renderMaker();
}

function renderMaker() {
  const theme = ANIMAL_THEMES[selectedAnimal];
  const controlLabel = selectedControlMode === 'tank' ? 'Draaien & Rijden' : 'Richtingen';
  makerControlLabel.textContent = `${controlLabel} • Eigen levels`;
  makerToolCoin.innerHTML = getSpriteImgMarkup('Data/Emoji-Data/muntje.webp', 68);
  makerToolKey.innerHTML = getKeySvgMarkup(activeMakerColor);
  makerToolDoor.innerHTML = getLockSvgMarkup(activeMakerColor, false);
  makerToolEnemy.innerHTML = getSpriteImgMarkup(theme.enemySprite, 72);
  makerToolStart.innerHTML = getSpriteImgMarkup(theme.sprite, 74);
  makerToolGoal.innerHTML = getSpriteImgMarkup(theme.goalSprite, 70);
  makerToolErase.innerHTML = getSpriteImgMarkup('Data/Emoji-Data/bezem.webp', 70);

  const draft = makerDrafts[activeMakerIndex];
  const size = draft.size;

  const serializedAll = makerDrafts.map((d, i) => serializeMakerDraft(d, i));
  const checkResults = serializedAll.map((lvl) => checkMakerLevel(lvl.grid, lvl.walls, lvl.doors));

  // Tabs renderen
  makerTabsEl.replaceChildren();
  makerDrafts.forEach((d, idx) => {
    const wrap = document.createElement('div');
    wrap.className = `maker-tab-wrap${idx === activeMakerIndex ? ' active' : ''}`;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'maker-tab-btn';
    const ok = checkResults[idx].ok;
    btn.textContent = `${idx + 1}${ok ? '' : '!'}`;
    btn.setAttribute('aria-label', `Level ${idx + 1}`);
    btn.addEventListener('click', () => {
      activeMakerIndex = idx;
      renderMaker();
    });
    wrap.append(btn);

    if (makerDrafts.length > 1) {
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'maker-tab-del';
      del.textContent = '✕';
      del.setAttribute('aria-label', `Verwijder Level ${idx + 1}`);
      del.addEventListener('click', () => {
        makerDrafts.splice(idx, 1);
        if (activeMakerIndex >= makerDrafts.length) activeMakerIndex = makerDrafts.length - 1;
        saveMakerDrafts();
        renderMaker();
      });
      wrap.append(del);
    }

    makerTabsEl.append(wrap);
  });

  makerAddBtn.disabled = makerDrafts.length >= MAX_CUSTOM_LEVELS;
  makerAddBtn.textContent = makerDrafts.length >= MAX_CUSTOM_LEVELS
    ? `${MAX_CUSTOM_LEVELS}/${MAX_CUSTOM_LEVELS}`
    : `+`;
  makerAddBtn.setAttribute('aria-label', 'Nieuw level toevoegen');

  makerSizeBtns.forEach((btn) => {
    const isSel = Number(btn.dataset.makerSize) === size;
    btn.classList.toggle('selected', isSel);
    btn.setAttribute('aria-pressed', String(isSel));
  });

  // Bord renderen
  makerBoardEl.replaceChildren();
  makerBoardEl.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
  makerBoardEl.style.gridTemplateRows = `repeat(${size}, 1fr)`;

  const isMakerFilled = (rr, cc) => rr >= 0 && rr < size && cc >= 0 && cc < size
    && draft.grid[rr][cc] === '#';

  const makerBlocked = new Set();
  let makerStartRow = size - 1;
  let makerStartCol = 0;
  for (let rr = 0; rr < size; rr += 1) {
    for (let cc = 0; cc < size; cc += 1) {
      if (draft.grid[rr][cc] === 'S') { makerStartRow = rr; makerStartCol = cc; }
      if (draft.grid[rr][cc] === 'E' || isMakerFilled(rr, cc)) makerBlocked.add(`${rr},${cc}`);
    }
  }
  const makerStartDir = resolveStartDir(makerStartRow, makerStartCol, size, draft.walls, makerBlocked, 'up', draft.doors);
  const baseAngle = DIR_TO_ANGLE[makerStartDir] || 0;
  const prevAngle = typeof draft._previewAngle === 'number' ? draft._previewAngle : baseAngle;
  const prevMod = ((prevAngle % 360) + 360) % 360;
  let diffAngle = baseAngle - prevMod;
  if (diffAngle > 180) diffAngle -= 360;
  if (diffAngle < -180) diffAngle += 360;
  const makerStartAngle = prevAngle + diffAngle;
  draft._previewAngle = makerStartAngle;

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const ch = draft.grid[r][c];
      const cell = document.createElement('div');
      cell.className = 'maker-cell';
      const curFilled = isMakerFilled(r, c);

      if (!curFilled) {
        if (draft.walls.has(`${r},${c}-T`) && !isMakerFilled(r - 1, c)) cell.classList.add('wall-top');
        if (draft.walls.has(`${r},${c}-R`) && !isMakerFilled(r, c + 1)) cell.classList.add('wall-right');
        if (draft.walls.has(`${r},${c}-B`) && !isMakerFilled(r + 1, c)) cell.classList.add('wall-bottom');
        if (draft.walls.has(`${r},${c}-L`) && !isMakerFilled(r, c - 1)) cell.classList.add('wall-left');
      }

      if (draft.doors.has(`${r},${c}-T`)) {
        cell.classList.add('door-top');
        cell.style.setProperty('--door-color-top', KEY_BADGE_COLORS[draft.doorColors.get(`${r - 1},${c}-B`) || 0]);
      }
      if (draft.doors.has(`${r},${c}-R`)) {
        cell.classList.add('door-right');
        cell.style.setProperty('--door-color-right', KEY_BADGE_COLORS[draft.doorColors.get(`${r},${c}-R`) || 0]);
      }
      if (draft.doors.has(`${r},${c}-B`)) {
        cell.classList.add('door-bottom');
        cell.style.setProperty('--door-color-bottom', KEY_BADGE_COLORS[draft.doorColors.get(`${r},${c}-B`) || 0]);
      }
      if (draft.doors.has(`${r},${c}-L`)) {
        cell.classList.add('door-left');
        cell.style.setProperty('--door-color-left', KEY_BADGE_COLORS[draft.doorColors.get(`${r},${c - 1}-R`) || 0]);
      }

      const content = document.createElement('div');
      content.className = 'maker-cell-content';

      if (ch === 'S') {
        cell.classList.add('cell-start');
        const img = document.createElement('img');
        img.src = theme.sprite;
        img.alt = theme.label;
        if (prevAngle !== makerStartAngle) {
          img.style.transform = `rotate(${prevAngle}deg)`;
          requestAnimationFrame(() => {
            void img.offsetWidth;
            img.style.transform = `rotate(${makerStartAngle}deg)`;
          });
        } else {
          img.style.transform = `rotate(${makerStartAngle}deg)`;
        }
        content.append(img);
      } else if (ch === 'G') {
        cell.classList.add('cell-goal');
        content.innerHTML = getSpriteImgMarkup(theme.goalSprite, 52);
      } else if (ch === 'E') {
        cell.classList.add('cell-enemy');
        content.innerHTML = getSpriteImgMarkup(theme.enemySprite, 54);
      } else if (ch === 'C') {
        content.innerHTML = getSpriteImgMarkup('Data/Emoji-Data/muntje.webp', 48);
      } else if (getKeyColorIndex(ch) !== -1) {
        content.innerHTML = getKeySvgMarkup(getKeyColorIndex(ch));
      } else if (curFilled) {
        cell.classList.add('cell-filled');
      }

      cell.append(content);

      const cellHit = document.createElement('button');
      cellHit.type = 'button';
      cellHit.className = 'maker-cell-hit';
      cellHit.setAttribute('aria-label', `Vakje rij ${r + 1}, kolom ${c + 1}`);
      cellHit.addEventListener('click', () => handleMakerCellClick(r, c));
      cell.append(cellHit);

      if (c < size - 1 && draft.doors.has(`${r},${c}-R`)) {
        const dColor = draft.doorColors.get(`${r},${c}-R`) || 0;
        const lock = document.createElement('span');
        lock.className = 'maker-door-lock maker-door-lock-right';
        lock.style.borderColor = KEY_BADGE_COLORS[dColor];
        lock.innerHTML = getLockSvgMarkup(dColor, false);
        cell.append(lock);
      }

      if (r < size - 1 && draft.doors.has(`${r},${c}-B`)) {
        const dColor = draft.doorColors.get(`${r},${c}-B`) || 0;
        const lock = document.createElement('span');
        lock.className = 'maker-door-lock maker-door-lock-bottom';
        lock.style.borderColor = KEY_BADGE_COLORS[dColor];
        lock.innerHTML = getLockSvgMarkup(dColor, false);
        cell.append(lock);
      }

      if (c < size - 1 && !curFilled && !isMakerFilled(r, c + 1)) {
        const rightEdge = document.createElement('button');
        rightEdge.type = 'button';
        rightEdge.className = 'maker-edge-hit maker-edge-hit-right';
        rightEdge.setAttribute('aria-label', `Rand rechts van vakje ${r + 1},${c + 1}`);
        rightEdge.addEventListener('click', (event) => {
          event.stopPropagation();
          if (activeMakerTool === 'door') {
            toggleMakerDoor(draft, r, c, 'R');
          } else {
            const hasWall = draft.walls.has(`${r},${c}-R`);
            setMakerEdge(draft.doors, size, r, c, 'R', false);
            draft.doorColors.delete(`${r},${c}-R`);
            setMakerEdge(draft.walls, size, r, c, 'R', !hasWall);
          }
          saveMakerDrafts();
          renderMaker();
        });
        cell.append(rightEdge);
      }

      if (r < size - 1 && !curFilled && !isMakerFilled(r + 1, c)) {
        const bottomEdge = document.createElement('button');
        bottomEdge.type = 'button';
        bottomEdge.className = 'maker-edge-hit maker-edge-hit-bottom';
        bottomEdge.setAttribute('aria-label', `Rand onder vakje ${r + 1},${c + 1}`);
        bottomEdge.addEventListener('click', (event) => {
          event.stopPropagation();
          if (activeMakerTool === 'door') {
            toggleMakerDoor(draft, r, c, 'B');
          } else {
            const hasWall = draft.walls.has(`${r},${c}-B`);
            setMakerEdge(draft.doors, size, r, c, 'B', false);
            draft.doorColors.delete(`${r},${c}-B`);
            setMakerEdge(draft.walls, size, r, c, 'B', !hasWall);
          }
          saveMakerDrafts();
          renderMaker();
        });
        cell.append(bottomEdge);
      }

      makerBoardEl.append(cell);
    }
  }

  // Haalbaarheid van alle levels controleren (hergebruik checkResults, geen dubbele berekeningen)
  const curCheck = checkResults[activeMakerIndex];
  const firstBrokenIdx = checkResults.findIndex((res) => !res.ok);

  if (!curCheck.ok) {
    makerStatusEl.className = 'maker-status err';
    makerStatusEl.textContent = curCheck.reason;
  } else if (firstBrokenIdx !== -1) {
    makerStatusEl.className = 'maker-status err';
    makerStatusEl.textContent = `Level ${firstBrokenIdx + 1} is nog niet haalbaar!`;
  } else {
    makerStatusEl.className = 'maker-status ok';
    makerStatusEl.textContent = makerDrafts.length === 1
      ? 'Dit level is haalbaar! Klaar om te spelen.'
      : `Alle ${makerDrafts.length} levels zijn haalbaar!`;
  }

  makerPlayBtn.disabled = firstBrokenIdx !== -1;
  makerPlayBtn.textContent = makerDrafts.length === 1
    ? 'Speel mijn level'
    : `Speel mijn ${makerDrafts.length} levels`;
}

function startCustomLevels(customLevels) {
  clearTimeout(stepTimeoutId);
  stepTimeoutId = null;
  isRunning = false;
  isSingleLevelMode = false;
  isCustomMakerMode = true;
  isEditorTestMode = false;
  preTestItemsSnapshot = null;
  workspace.inert = false;
  selectedDifficulty = 'medium';
  activeLevels = customLevels;
  currentLevelIndex = 0;
  totalSessionCoinsCollected = 0;
  totalSessionCoinsAvailable = 0;
  answerProgressContainer.hidden = false;
  backToSetupButton.textContent = 'Terug naar bouwer';

  answerProgress.forEach((item, index) => {
    item.hidden = index >= activeLevels.length;
    item.textContent = '○';
    item.className = '';
    item.setAttribute('aria-label', `Ronde ${index + 1}`);
  });

  const isTank = selectedControlMode === 'tank';
  tankControls.hidden = !isTank;
  dirControls.hidden = isTank;

  // Spelregels van Makkelijk/Gemiddeld: mét Test-knop, mét richting-voorbeeld (bij Draaien & Rijden), mét Wis alles
  btnTest.hidden = false;
  btnTest.parentElement.classList.remove('no-test');
  directionPreview.hidden = shouldHideDirectionPreview();
  btnClearAll.hidden = false;

  levelMakerSection.hidden = true;
  vakkenspelSetup.hidden = true;
  levelPicker.hidden = true;
  gameSession.hidden = false;
  workspace.hidden = false;
  result.hidden = true;
  trophy.hidden = true;
  changeSetupButton.textContent = 'Terug naar bouwer';

  loadLevel(activeLevels[0]);
}

openLevelMakerButton.addEventListener('click', () => {
  vakkenspelSetup.hidden = true;
  levelMakerSection.hidden = false;
  renderMaker();
});

backFromMakerBtn.addEventListener('click', () => {
  levelMakerSection.hidden = true;
  vakkenspelSetup.hidden = false;
});

makerAddBtn.addEventListener('click', () => {
  if (makerDrafts.length >= MAX_CUSTOM_LEVELS) return;
  makerDrafts.push(createBlankMakerDraft(6));
  activeMakerIndex = makerDrafts.length - 1;
  saveMakerDrafts();
  renderMaker();
});

makerSizeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const newSize = Number(btn.dataset.makerSize);
    const draft = makerDrafts[activeMakerIndex];
    if (draft.size === newSize) return;
    switchMakerDraftSize(draft, newSize);
    saveMakerDrafts();
    renderMaker();
  });
});

makerToolBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeMakerTool = btn.dataset.makerTool;
    makerToolBtns.forEach((b) => b.classList.toggle('active', b === btn));
  });
});

makerColorDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    activeMakerColor = Number(dot.dataset.makerColor) || 0;
    makerColorDots.forEach((d) => d.classList.toggle('active', d === dot));
    renderMaker();
  });
});

makerClearBtn.addEventListener('click', () => {
  const curSize = makerDrafts[activeMakerIndex].size;
  makerDrafts[activeMakerIndex] = createBlankMakerDraft(curSize);
  saveMakerDrafts();
  renderMaker();
});

let confirmClearAllTimeout = null;
makerClearAllBtn.addEventListener('click', () => {
  if (makerClearAllBtn.dataset.armed !== '1') {
    makerClearAllBtn.dataset.armed = '1';
    makerClearAllBtn.textContent = 'Klik nogmaals om alles te wissen';
    clearTimeout(confirmClearAllTimeout);
    confirmClearAllTimeout = setTimeout(() => {
      makerClearAllBtn.dataset.armed = '0';
      makerClearAllBtn.textContent = 'Alle levels wissen';
    }, 3000);
    return;
  }
  clearTimeout(confirmClearAllTimeout);
  makerClearAllBtn.dataset.armed = '0';
  makerClearAllBtn.textContent = 'Alle levels wissen';
  makerDrafts = [createBlankMakerDraft(6)];
  activeMakerIndex = 0;
  saveMakerDrafts();
  renderMaker();
});

makerPlayBtn.addEventListener('click', () => {
  const serialized = makerDrafts.map((d, i) => serializeMakerDraft(d, i));
  if (serialized.some((lvl) => !checkMakerLevel(lvl.grid, lvl.walls, lvl.doors).ok)) return;
  startCustomLevels(serialized);
});

if (typeof createGridNav === 'function') {
  const isMakerNavVisible = (el) => !el.hidden && !el.disabled && el.offsetParent !== null;
  createGridNav({
    container: levelMakerSection,
    selector: 'button',
    spatial: true,
    isActive: () => !levelMakerSection.hidden,
    isNavigable: isMakerNavVisible
  });
}
