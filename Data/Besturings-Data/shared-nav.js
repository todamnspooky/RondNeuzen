/* ==========================================================================
   RONDNEUZEN.NL - GEDEELDE NAVIGATIE & GAME-HELPERS
   - Toetsenbord-besturing voor .games-link, #menu-toggle en .menu
   - Automatische streak-vlam op .answer-progress
   - Vergevingsgezinde pointer-clicks op knoppen en links
   - Gedeelde winscherm-helper (applyGameResult) voor percentage-spellen
   ========================================================================== */

(function initSharedNav() {
  const gamesLink = document.querySelector('.games-link');
  const menuToggle = document.getElementById('menu-toggle');
  const menuNav = document.querySelector('.menu');
  const menuLinks = menuNav ? [...menuNav.querySelectorAll('a')] : [];

  if (!gamesLink && !menuToggle) return;

  function isMenuToggleVisible() {
    return Boolean(menuToggle && menuToggle.offsetParent !== null);
  }

  function getVisibleNavItems() {
    const items = [];
    if (gamesLink) items.push(gamesLink);
    if (isMenuToggleVisible()) {
      items.push(menuToggle);
      if (menuToggle.checked) {
        items.push(...menuLinks);
      }
    }
    return items;
  }

  function isNavElement(el) {
    return el === gamesLink || el === menuToggle || menuLinks.includes(el);
  }

  function toggleMenu() {
    if (!menuToggle) return;
    menuToggle.checked = !menuToggle.checked;
    menuToggle.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function focusMainFirst() {
    const mainEl = [...document.querySelectorAll('main a, main button, main [tabindex]')].find(
      (el) => !el.hidden && !el.disabled && el.offsetParent !== null && !el.closest('[inert]')
    );
    if (mainEl) {
      mainEl.focus({ preventScroll: true });
      if (typeof mainEl.scrollIntoView === 'function') {
        mainEl.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
      return true;
    }
    return false;
  }

  document.addEventListener('pointerdown', (e) => {
    if (!menuToggle || !menuToggle.checked) return;
    const t = e.target;
    if (t === menuToggle || (menuNav && menuNav.contains(t)) || (t && t.closest && t.closest('.menu-button'))) {
      return;
    }
    menuToggle.checked = false;
    menuToggle.dispatchEvent(new Event('change', { bubbles: true }));
  });

  document.addEventListener('rn:grid-top-edge', () => {
    const target = isMenuToggleVisible() ? menuToggle : gamesLink;
    if (target) target.focus({ preventScroll: true });
  });

  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented) return;

    const active = document.activeElement;
    if (active && active !== menuToggle) {
      const tag = active.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || active.isContentEditable) {
        return;
      }
    }

    if (e.key === 'Escape') {
      if (menuToggle && menuToggle.checked) {
        e.preventDefault();
        menuToggle.checked = false;
        menuToggle.dispatchEvent(new Event('change', { bubbles: true }));
        menuToggle.focus({ preventScroll: true });
        return;
      }

      const visibleBack = [...document.querySelectorAll('main .back-link')].find(
        (el) => !el.hidden && !el.disabled && el.offsetParent !== null && !el.closest('[inert]')
      );
      if (visibleBack) {
        e.preventDefault();
        visibleBack.click();
        return;
      }

      const setupBack = document.querySelector('#choose-table, #choose-category, #change-setup, #choose-level');
      if (setupBack) {
        e.preventDefault();
        setupBack.click();
        return;
      }

      const homeLink = menuNav ? menuNav.querySelector('a[href="index.html"]') : null;
      if (homeLink && !location.pathname.endsWith('index.html') && location.pathname !== '/') {
        e.preventDefault();
        homeLink.click();
      }
      return;
    }

    const inNav = isNavElement(active);
    const isArrowNext = e.key === 'ArrowDown' || e.key === 'ArrowRight';
    const isArrowPrev = e.key === 'ArrowUp' || e.key === 'ArrowLeft';
    const isActivate = e.key === ' ' || e.key === 'Enter';

    if (inNav && isActivate) {
      e.preventDefault();
      if (active === menuToggle) {
        toggleMenu();
      } else {
        active.click();
      }
      return;
    }

    if (!isArrowNext && !isArrowPrev) return;

    if (!inNav) {
      const hasInteractiveMain = Boolean(
        document.querySelector('main a, main button, main input, main textarea, main select, main [tabindex]')
      );
      if (!hasInteractiveMain && (!active || active === document.body)) {
        const items = getVisibleNavItems();
        if (items.length) {
          e.preventDefault();
          items[0].focus({ preventScroll: true });
        }
      }
      return;
    }

    const items = getVisibleNavItems();
    const idx = items.indexOf(active);
    if (idx === -1) return;

    e.preventDefault();
    if (e.key === 'ArrowRight' && focusMainFirst()) {
      if (menuToggle && menuToggle.checked) {
        menuToggle.checked = false;
        menuToggle.dispatchEvent(new Event('change', { bubbles: true }));
      }
      return;
    }
    if (isArrowNext && idx === items.length - 1 && (!menuToggle || !menuToggle.checked)) {
      if (focusMainFirst()) return;
    }
    const nextIdx = isArrowNext
      ? Math.min(items.length - 1, idx + 1)
      : Math.max(0, idx - 1);
    items[nextIdx].focus({ preventScroll: true });
  });
})();

/* ==========================================================================
   RONDNEUZEN.NL - AUTOMATISCHE STREAK-VLAM OP .answer-progress
   Zet .streak-fire op de actieve reeks vanaf 4 goede antwoorden op rij.
   ========================================================================== */
(function initAnswerProgressStreak() {
  const lists = [...document.querySelectorAll('.answer-progress')];
  if (!lists.length || typeof MutationObserver !== 'function') return;

  lists.forEach((list) => {
    let updating = false;

    function syncStreak() {
      if (updating) return;
      updating = true;
      try {
        const items = [...list.children];
        let streak = 0;
        let last = 0;
        for (let i = 0; i < items.length; i += 1) {
          if (items[i].classList.contains('correct')) {
            streak += 1;
            last = i + 1;
          } else if (items[i].classList.contains('incorrect')) {
            streak = 0;
            last = i + 1;
          } else {
            break;
          }
        }
        items.forEach((li, i) => {
          const shouldFire = streak >= 4 && i >= last - streak && i < last;
          if (li.classList.contains('streak-fire') !== shouldFire) {
            li.classList.toggle('streak-fire', shouldFire);
          }
        });
        if (streak >= 4 && typeof requestAnimationFrame === 'function') {
          const start = last - streak;
          requestAnimationFrame(() => {
            const firstEl = items[start];
            if (!firstEl || typeof firstEl.getAnimations !== 'function') return;
            const refAnim = firstEl.getAnimations().find((a) => a.animationName === 'streak-pulse');
            if (!refAnim || refAnim.startTime === null) return;
            for (let i = start + 1; i < last; i += 1) {
              const anim = items[i].getAnimations().find((a) => a.animationName === 'streak-pulse');
              if (anim) anim.startTime = refAnim.startTime;
            }
          });
        }
      } finally {
        updating = false;
      }
    }

    const observer = new MutationObserver(syncStreak);
    observer.observe(list, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class']
    });
    syncStreak();
  });
})();

(function initForgivingPointerClicks() {
  let pressed = null;
  const pendingClicks = new Set();
  let suppressed = null;
  let synthesizing = false;

  document.addEventListener('pointerdown', (e) => {
    document.documentElement.classList.toggle('rn-touch', e.pointerType === 'touch' || e.pointerType === 'pen');
    suppressed = null;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const target = e.target && e.target.closest ? e.target.closest('button:not(:disabled), a[href]') : null;
    if (!target) {
      pressed = null;
      return;
    }
    pressed = {
      target,
      pointerId: e.pointerId,
      pointerType: e.pointerType,
      startX: e.clientX,
      startY: e.clientY
    };
  }, true);

  document.addEventListener('click', (e) => {
    if (!synthesizing && suppressed && Date.now() < suppressed.expiresAt) {
      const sameTarget = e.target === suppressed.target || suppressed.target.contains(e.target);
      const nearSameSpot = Number.isFinite(e.clientX) && Number.isFinite(e.clientY)
        && Math.hypot(e.clientX - suppressed.x, e.clientY - suppressed.y) <= 48;
      if (sameTarget || nearSameSpot) {
        suppressed = null;
        e.stopImmediatePropagation();
        e.preventDefault();
        return;
      }
    }
    pendingClicks.forEach((entry) => {
      if (e.target === entry.target || entry.target.contains(e.target)) {
        entry.clicked = true;
      }
    });
  }, true);

  document.addEventListener('pointerup', (e) => {
    if (!pressed || e.pointerId !== pressed.pointerId) return;
    const current = pressed;
    pressed = null;

    if (current.pointerType !== 'mouse') {
      const dist = Math.hypot(e.clientX - current.startX, e.clientY - current.startY);
      if (dist > 48) return;
    }

    const entry = { target: current.target, clicked: false };
    pendingClicks.add(entry);
    const upX = e.clientX;
    const upY = e.clientY;
    setTimeout(() => {
      pendingClicks.delete(entry);
      if (!entry.clicked && entry.target && entry.target.isConnected && !entry.target.disabled) {
        suppressed = { target: entry.target, x: upX, y: upY, expiresAt: Date.now() + 350 };
        synthesizing = true;
        try {
          entry.target.click();
        } finally {
          synthesizing = false;
        }
      }
    }, 0);
  }, true);

  document.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') {
      document.documentElement.classList.remove('rn-touch');
    }
  }, { passive: true });

  document.addEventListener('pointercancel', (e) => {
    if (pressed && e.pointerId === pressed.pointerId) {
      pressed = null;
    }
  }, true);
})();

/* ==========================================================================
   RONDNEUZEN.NL - GEDEELDE WINSCHERM-HELPER VOOR PERCENTAGE-SPELLEN
   Bepaalt tier (perfect/gold/silver/bronze/none), medaille-icoon en titel.
   ========================================================================== */
function applyGameResult({
  resultEl = document.getElementById('game-result'),
  trophyEl = document.getElementById('trophy'),
  titleEl = document.getElementById('result-title'),
  score = 0,
  total = 0,
  createRewardEl = null
} = {}) {
  const ratio = total > 0 ? score / total : 0;
  const tier = total <= 0 || ratio < 0.25
    ? 'none'
    : score >= total
      ? 'perfect'
      : ratio >= 0.8
        ? 'gold'
        : ratio >= 0.5
          ? 'silver'
          : 'bronze';

  const rewardSrcMap = {
    perfect: 'Data/Emoji-Data/Normaal/Plat/trophy_flat.svg',
    gold: 'Data/Emoji-Data/Normaal/Plat/1st_place_medal_flat.svg',
    silver: 'Data/Emoji-Data/Normaal/Plat/2nd_place_medal_flat.svg',
    bronze: 'Data/Emoji-Data/Normaal/Plat/3rd_place_medal_flat.svg',
    none: ''
  };

  const tierTitles = {
    perfect: 'Gefeliciteerd!',
    gold: 'Knap gedaan!',
    silver: 'Goed gedaan!',
    bronze: 'Goed geprobeerd!',
    none: 'Nog even oefenen!'
  };

  const rewardSrc = rewardSrcMap[tier];
  if (resultEl) {
    resultEl.dataset.tier = tier;
  }

  if (trophyEl) {
    if (rewardSrc) {
      let node = null;
      if (typeof createRewardEl === 'function') {
        node = createRewardEl(tier, rewardSrc);
      } else {
        const img = document.createElement('img');
        img.className = 'rn-emoji';
        img.src = rewardSrc;
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        img.draggable = false;
        node = img;
      }
      if (node) {
        trophyEl.replaceChildren(node);
        trophyEl.hidden = false;
      } else {
        trophyEl.hidden = true;
      }
    } else {
      trophyEl.hidden = true;
    }
  }

  if (titleEl) {
    titleEl.textContent = tierTitles[tier];
  }

  return { tier, title: tierTitles[tier], rewardSrc };
}
