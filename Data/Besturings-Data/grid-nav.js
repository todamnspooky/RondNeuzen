/* ==========================================================================
   RONDNEUZEN.NL - GEDEELDE GRID-NAVIGATIE (Pijltjes + Space/Enter)
   Elk spel bepaalt zelf welk raster meedoet en welke vakjes selecteerbaar zijn.
   ========================================================================== */

function createGridNav(options) {
  const {
    container,
    selector = 'button, a, [tabindex]',
    getColumns = null,
    isActive = () => true,
    isNavigable = (el) => !el.hidden && !el.disabled,
    isSelectable = (el) => !el.disabled && el.getAttribute('aria-disabled') !== 'true',
    onActivate = (el) => el.click(),
    wrap = false,
    spatial = false
  } = options || {};

  if (!container) {
    throw new Error('createGridNav: container ontbreekt.');
  }

  let lastEl = null;
  let lastRect = null;

  function rememberEl(el) {
    lastEl = el || null;
    if (el && typeof el.getBoundingClientRect === 'function') {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) lastRect = r;
    }
  }

  container.addEventListener('focusin', (e) => {
    const target = e.target && e.target.closest ? e.target.closest(selector) : null;
    if (target && container.contains(target) && isNavigable(target)) {
      rememberEl(target);
    }
  });

  function getItems() {
    return [...container.querySelectorAll(selector)].filter(isNavigable);
  }

  function resolveColumns() {
    if (typeof getColumns === 'function') {
      const cols = Number(getColumns());
      if (cols > 0) return cols;
    }
    const template = getComputedStyle(container).gridTemplateColumns;
    if (template && template !== 'none') {
      const count = template.trim().split(/\s+/).length;
      if (count > 0) return count;
    }
    return 1;
  }

  function focusItem(el) {
    if (!el) return false;
    el.focus({ preventScroll: true });
    if (typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    rememberEl(el);
    return true;
  }

  function focusFirst() {
    const items = getItems();
    const first = items.find(isSelectable) || items[0];
    return focusItem(first);
  }

  function moveFrom(currentIndex, delta, items) {
    const len = items.length;
    if (!len) return false;

    let nextIndex = currentIndex + delta;
    while (nextIndex >= 0 && nextIndex < len) {
      const candidate = items[nextIndex];
      if (isNavigable(candidate)) {
        return focusItem(candidate);
      }
      nextIndex += delta;
    }

    if (wrap) {
      const wrapped = ((currentIndex + delta) % len + len) % len;
      if (isNavigable(items[wrapped])) {
        return focusItem(items[wrapped]);
      }
    }
    return false;
  }

  function moveSpatial(originRect, excludeEl, key, items) {
    const r0 = originRect;
    const cx0 = r0.left + r0.width / 2;
    const cy0 = r0.top + r0.height / 2;

    const candidates = items
      .filter((el) => el !== excludeEl && isNavigable(el))
      .map((el) => {
        const r = el.getBoundingClientRect();
        return { el, r, cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
      })
      .filter((c) => c.r.width > 0 && c.r.height > 0);

    if (key === 'ArrowRight' || key === 'ArrowLeft') {
      const rowTol = Math.max(12, r0.height * 0.6);
      const sameRow = candidates.filter((c) => {
        if (Math.abs(c.cy - cy0) > rowTol) return false;
        return key === 'ArrowRight' ? c.cx > cx0 + 2 : c.cx < cx0 - 2;
      });
      if (!sameRow.length) return false;
      sameRow.sort((a, b) => Math.abs(a.cx - cx0) - Math.abs(b.cx - cx0));
      return focusItem(sameRow[0].el);
    }

    const colTol = Math.max(12, r0.height * 0.45);
    const vertical = candidates.filter((c) =>
      key === 'ArrowDown' ? c.cy > cy0 + colTol : c.cy < cy0 - colTol
    );
    if (!vertical.length) return false;

    const minDy = Math.min(...vertical.map((c) => Math.abs(c.cy - cy0)));
    const nearestRow = vertical.filter((c) => Math.abs(c.cy - cy0) <= minDy + 14);
    nearestRow.sort((a, b) => Math.abs(a.cx - cx0) - Math.abs(b.cx - cx0));
    return focusItem(nearestRow[0].el);
  }

  function handleKeyDown(e) {
    if (!isActive()) return;
    if (e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented) return;

    const key = e.key;
    const isArrow = key === 'ArrowRight' || key === 'ArrowLeft' || key === 'ArrowDown' || key === 'ArrowUp';
    const isActivate = key === ' ' || key === 'Enter';
    if (!isArrow && !isActivate) return;

    const items = getItems();
    if (!items.length) return;

    const active = document.activeElement;
    const currentIndex = items.indexOf(active);

    if (isActivate) {
      if (currentIndex === -1) return;
      const currentEl = items[currentIndex];
      rememberEl(currentEl);
      e.preventDefault();
      if (isSelectable(currentEl)) {
        onActivate(currentEl, e);
        if (isActive()) {
          const afterItems = getItems();
          const afterActive = document.activeElement;
          const stillFocused = afterActive && afterActive !== document.body && afterItems.includes(afterActive);
          if (!stillFocused && lastRect && afterItems.length) {
            const cx0 = lastRect.left + lastRect.width / 2;
            const cy0 = lastRect.top + lastRect.height / 2;
            const nearest = [...afterItems].sort((a, b) => {
              const ra = a.getBoundingClientRect();
              const rb = b.getBoundingClientRect();
              const da = Math.hypot((ra.left + ra.width / 2) - cx0, (ra.top + ra.height / 2) - cy0);
              const db = Math.hypot((rb.left + rb.width / 2) - cx0, (rb.top + rb.height / 2) - cy0);
              return da - db;
            })[0];
            focusItem(nearest);
          }
        }
      }
      return;
    }

    e.preventDefault();
    let moved = false;

    if (currentIndex === -1) {
      const liveLast = lastEl && container.contains(lastEl) && lastEl.offsetParent !== null ? lastEl : null;
      const originRect = liveLast ? liveLast.getBoundingClientRect() : lastRect;
      const canUseLast = (!active || active === document.body) && originRect && originRect.width > 0;

      if (canUseLast && spatial) {
        moved = moveSpatial(originRect, liveLast, key, items);
        if (!moved && key === 'ArrowUp') {
          document.dispatchEvent(new CustomEvent('rn:grid-top-edge'));
          return;
        }
        if (!moved && items.length) {
          const cx0 = originRect.left + originRect.width / 2;
          const cy0 = originRect.top + originRect.height / 2;
          const nearest = [...items].sort((a, b) => {
            const ra = a.getBoundingClientRect();
            const rb = b.getBoundingClientRect();
            const da = Math.hypot((ra.left + ra.width / 2) - cx0, (ra.top + ra.height / 2) - cy0);
            const db = Math.hypot((rb.left + rb.width / 2) - cx0, (rb.top + rb.height / 2) - cy0);
            return da - db;
          })[0];
          focusItem(nearest);
        }
        return;
      }
      if (canUseLast && !spatial && liveLast) {
        const allEls = [...container.querySelectorAll(selector)].filter((el) => !el.hidden);
        const lastIdx = allEls.indexOf(liveLast);
        if (lastIdx !== -1) {
          const cols = resolveColumns();
          const delta = key === 'ArrowRight' ? 1 : key === 'ArrowLeft' ? -1 : key === 'ArrowDown' ? cols : -cols;
          let probe = lastIdx + delta;
          while (probe >= 0 && probe < allEls.length) {
            if (isNavigable(allEls[probe])) {
              focusItem(allEls[probe]);
              return;
            }
            probe += delta;
          }
        }
      }
      focusFirst();
      return;
    }

    if (spatial) {
      moved = moveSpatial(items[currentIndex].getBoundingClientRect(), items[currentIndex], key, items);
    } else {
      const cols = resolveColumns();
      if (key === 'ArrowRight') moved = moveFrom(currentIndex, 1, items);
      else if (key === 'ArrowLeft') moved = moveFrom(currentIndex, -1, items);
      else if (key === 'ArrowDown') moved = moveFrom(currentIndex, cols, items);
      else if (key === 'ArrowUp') moved = moveFrom(currentIndex, -cols, items);
    }

    if (!moved && key === 'ArrowUp') {
      document.dispatchEvent(new CustomEvent('rn:grid-top-edge'));
    }
  }

  document.addEventListener('keydown', handleKeyDown);

  return {
    getItems,
    focusFirst,
    destroy() {
      document.removeEventListener('keydown', handleKeyDown);
    }
  };
}
