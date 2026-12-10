/* ==========================================================================
   RONDNEUZEN.NL - GEDEELDE NAVIGATIE TOETSENBORD-BESTURING
   Pijltjes + Spatie/Enter + Escape voor .games-link, #menu-toggle en .menu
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

      const setupBack = document.querySelector('#choose-table, #choose-category, #change-setup');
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
