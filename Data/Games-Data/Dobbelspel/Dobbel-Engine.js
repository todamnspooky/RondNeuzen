/* ==========================================================================
   Dobbel-Engine — Herbruikbare dobbelsteen-, 3D-kubus- en animatie-module
   Offline / file:// compatibel (geen ES modules of externe libraries).
   ========================================================================== */
(function initDobbelEngine(global) {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const PIP_COORDS = Object.freeze({
    1: [[50, 50]],
    2: [[28, 28], [72, 72]],
    3: [[28, 28], [50, 50], [72, 72]],
    4: [[28, 28], [72, 28], [28, 72], [72, 72]],
    5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]],
    6: [[28, 25], [72, 25], [28, 50], [72, 50], [28, 75], [72, 75]]
  });

  // Rotaties om elk vlak (1..6) recht naar voren te draaien op de 3D-kubus
  const CUBE_ROTATIONS = Object.freeze({
    1: { x: 0, y: 0 },
    2: { x: -90, y: 0 },
    3: { x: 0, y: -90 },
    4: { x: 0, y: 90 },
    5: { x: 90, y: 0 },
    6: { x: 0, y: 180 }
  });

  function prefersReducedMotion() {
    return typeof global.matchMedia === 'function' &&
      global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Verse dobbelsteen per worp met Fisher-Yates (standaard 6 zijden)
  function rollDie(sides = 6) {
    const faces = [];
    for (let i = 1; i <= sides; i += 1) faces.push(i);
    return shuffle(faces)[0];
  }

  function createDieSvg(value) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('class', 'dobbel-die');
    svg.setAttribute('aria-label', `Dobbelsteen ${value}`);

    const rect = document.createElementNS(SVG_NS, 'rect');
    rect.setAttribute('x', '5');
    rect.setAttribute('y', '5');
    rect.setAttribute('width', '90');
    rect.setAttribute('height', '90');
    rect.setAttribute('rx', '18');
    rect.setAttribute('class', 'dobbel-die-body');
    svg.appendChild(rect);

    (PIP_COORDS[value] || []).forEach(([cx, cy]) => {
      const dot = document.createElementNS(SVG_NS, 'circle');
      dot.setAttribute('cx', String(cx));
      dot.setAttribute('cy', String(cy));
      dot.setAttribute('r', '9.5');
      dot.setAttribute('class', 'dobbel-die-pip');
      svg.appendChild(dot);
    });

    return svg;
  }

  function createCubeController({ trayEl, moverEl, cubeEl, sceneEl }) {
    let spinTurnsX = 0;
    let spinTurnsY = 0;

    function buildFaces() {
      cubeEl.querySelectorAll('.dobbel-cube-face').forEach((face) => {
        const val = Number(face.dataset.face);
        face.replaceChildren(createDieSvg(val));
      });
    }

    function setSpent(isSpent) {
      if (sceneEl) sceneEl.classList.toggle('is-spent', Boolean(isSpent));
    }

    function setFace(value) {
      const target = CUBE_ROTATIONS[value] || CUBE_ROTATIONS[1];
      setSpent(false);
      moverEl.style.transition = 'none';
      moverEl.style.transform = 'translateX(0)';
      cubeEl.style.transition = 'none';
      cubeEl.style.transform = `rotateX(${target.x}deg) rotateY(${target.y}deg)`;
      void cubeEl.offsetWidth;
      cubeEl.style.transition = '';
      moverEl.style.transition = '';
    }

    function spinTo(value, { direction = 1 } = {}) {
      const target = CUBE_ROTATIONS[value] || CUBE_ROTATIONS[1];
      setSpent(false);
      if (prefersReducedMotion()) {
        setFace(value);
        return 0;
      }

      const trayWidth = trayEl ? trayEl.clientWidth : 600;
      const cubeWidth = moverEl.offsetWidth || 72;
      const offset = Math.ceil(trayWidth / 2 + cubeWidth * 0.85);
      const startX = direction >= 0 ? -offset : offset;
      const dir = direction >= 0 ? 1 : -1;

      const turnsX = 1 + Math.floor(Math.random() * 2);
      const turnsY = 1 + Math.floor(Math.random() * 2);
      const maxTurns = Math.max(turnsX, turnsY);
      const duration = 750 + maxTurns * 180 + Math.floor(Math.random() * 200);
      const timing = `transform ${duration}ms cubic-bezier(0.25, 0.85, 0.35, 1)`;

      moverEl.style.transition = 'none';
      moverEl.style.transform = `translateX(${startX}px)`;
      void moverEl.offsetWidth;

      spinTurnsX += turnsX;
      spinTurnsY += dir * turnsY;
      const degX = spinTurnsX * 360 + target.x;
      const degY = spinTurnsY * 360 + target.y;

      moverEl.style.transition = timing;
      cubeEl.style.transition = timing;
      moverEl.style.transform = 'translateX(0)';
      cubeEl.style.transform = `rotateX(${degX}deg) rotateY(${degY}deg)`;

      return duration;
    }

    function getSceneRect() {
      return sceneEl ? sceneEl.getBoundingClientRect() : null;
    }

    return Object.freeze({
      buildFaces,
      setSpent,
      setFace,
      spinTo,
      getSceneRect
    });
  }

  function makeBorderShadow(px) {
    return `inset 0 0 0 ${px}px var(--deep-blue), 0 10px 26px rgba(22, 67, 84, 0.22)`;
  }

  // Laat een losse dobbelsteen in een boog van een start-rect naar een eindpositie vliegen
  // en vormt hem vloeiend om van vierkant (3px) naar afgerond (18%, size * 0.07).
  function createFlyingDie({
    startRect,
    entryX,
    entryY,
    size,
    value,
    arcBiasX = 0,
    duration = 1240,
    onReady
  }) {
    if (!startRect || typeof Element.prototype.animate !== 'function') {
      if (onReady) onReady(null);
      return null;
    }

    const el = document.createElement('div');
    el.className = 'dobbel-flying-die';
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.append(createDieSvg(value));
    document.body.appendChild(el);

    let cancelled = false;
    const cancel = () => {
      cancelled = true;
      el.remove();
    };

    const startScale = (startRect.width || size) / size;
    const startX = startRect.left + (startRect.width - size) / 2;
    const startY = startRect.top + (startRect.height - size) / 2;
    const arcMidX = (startX + entryX) / 2 + arcBiasX;
    const arcMidY = Math.min(startY, entryY) - 28;
    const targetBorder = Number((size * 0.07).toFixed(1));
    const midBorder = Number(((3 + targetBorder) / 2).toFixed(1));
    const endBorderShadow = makeBorderShadow(targetBorder);

    const anim = el.animate([
      {
        transform: `translate(${startX}px, ${startY}px) scale(${startScale})`,
        borderRadius: '0px',
        boxShadow: makeBorderShadow(3)
      },
      {
        transform: `translate(${arcMidX}px, ${arcMidY}px) scale(${(startScale + 1) / 2})`,
        borderRadius: '10%',
        boxShadow: makeBorderShadow(midBorder)
      },
      {
        transform: `translate(${entryX}px, ${entryY}px) scale(1)`,
        borderRadius: '18%',
        boxShadow: endBorderShadow
      }
    ], {
      duration,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'forwards'
    });

    const handle = { el, size, entryX, entryY, endBorderShadow, isCancelled: () => cancelled, cancel };

    anim.onfinish = () => {
      if (cancelled) return;
      if (onReady) onReady(handle);
    };

    return handle;
  }

  function moveFlyingDie({
    handle,
    fromX,
    fromY,
    toX,
    toY,
    duration = 420,
    easing = 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    removeOnFinish = false,
    onDone
  }) {
    if (!handle || handle.isCancelled() || typeof Element.prototype.animate !== 'function') {
      if (onDone) onDone();
      return;
    }

    const anim = handle.el.animate([
      {
        transform: `translate(${fromX}px, ${fromY}px) scale(1)`,
        borderRadius: '18%',
        boxShadow: handle.endBorderShadow
      },
      {
        transform: `translate(${toX}px, ${toY}px) scale(1)`,
        borderRadius: '18%',
        boxShadow: handle.endBorderShadow
      }
    ], {
      duration,
      easing,
      fill: 'forwards'
    });

    anim.onfinish = () => {
      if (handle.isCancelled()) return;
      if (removeOnFinish) handle.cancel();
      if (onDone) onDone();
    };
  }

  // Algemene FLIP-schuif (horizontaal 'x' of verticaal 'y') voor overblijvende stenen
  function animateFlip(items, { axis = 'x', duration = 360, easing = 'cubic-bezier(0.2, 0.8, 0.2, 1)' } = {}) {
    if (typeof Element.prototype.animate !== 'function') return 0;
    const isY = axis === 'y';
    let moved = 0;
    items.forEach(({ el, oldPos, oldLeft }) => {
      if (!el) return;
      const target = el.querySelector('.dobbel-die') || el;
      const rect = el.getBoundingClientRect();
      const prev = typeof oldPos === 'number' ? oldPos : oldLeft;
      const delta = prev - (isY ? rect.top : rect.left);
      if (Math.abs(delta) < 1) return;
      moved += 1;
      const fromTransform = isY ? `translateY(${delta}px)` : `translateX(${delta}px)`;
      const toTransform = isY ? 'translateY(0)' : 'translateX(0)';
      target.animate([
        { transform: fromTransform },
        { transform: toTransform }
      ], { duration, easing });
    });
    return moved;
  }

  function animateFlipHorizontal(items, opts) {
    return animateFlip(items, { ...(opts || {}), axis: 'x' });
  }

  global.DobbelEngine = Object.freeze({
    PIP_COORDS,
    CUBE_ROTATIONS,
    prefersReducedMotion,
    shuffle,
    rollDie,
    createDieSvg,
    createCubeController,
    createFlyingDie,
    moveFlyingDie,
    animateFlip,
    animateFlipHorizontal
  });
})(window);
