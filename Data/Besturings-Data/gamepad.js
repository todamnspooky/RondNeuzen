/* ==========================================================================
   RONDNEUZEN.NL - GEDEELDE GAMEPAD / CONTROLLER-BESTURING (Gamepad API)
   Vertaalt D-pad / linker stick naar pijltjestoetsen, A naar Spatie, B naar Backspace en X naar Escape.
   ========================================================================== */

(function initGamepadNav() {
  if (typeof navigator === 'undefined' || typeof navigator.getGamepads !== 'function') return;

  const DIRECTION_BUTTONS = [
    [12, 'ArrowUp', 'ArrowUp'],
    [13, 'ArrowDown', 'ArrowDown'],
    [14, 'ArrowLeft', 'ArrowLeft'],
    [15, 'ArrowRight', 'ArrowRight']
  ];
  const ACTION_BUTTONS = [
    [0, ' ', 'Space'],
    [1, 'Backspace', 'Backspace'],
    [2, 'Escape', 'Escape'],
    [3, 't', 'KeyT'],
    [9, 'Enter', 'Enter']
  ];
  const STICK_DEADZONE = 0.55;
  const INITIAL_REPEAT_MS = 340;
  const REPEAT_INTERVAL_MS = 150;

  const heldState = new Map();
  const seededPads = new Set();
  let rafId = null;
  let hasSeenPadInSession = false;
  try {
    hasSeenPadInSession = sessionStorage.getItem('rn_gamepad_seen') === '1';
  } catch (err) {
    hasSeenPadInSession = false;
  }
  let skipHeldOnNextSeed = hasSeenPadInSession;

  function setGamepadActive(active) {
    document.documentElement.classList.toggle('gamepad-active', active);
  }

  function isFocusableVisible(el) {
    if (!el || el.hidden || el.closest('[hidden], [inert], [aria-hidden="true"]')) return false;
    if (el.id === 'menu-toggle') {
      const btn = document.querySelector('.menu-button');
      if (btn && window.getComputedStyle(btn).display === 'none') return false;
    }
    if (el.closest('.menu')) {
      const toggle = document.getElementById('menu-toggle');
      if (!toggle || !toggle.checked) return false;
    }
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || style.visibility === 'collapse') {
      return false;
    }
    return el.getClientRects().length > 0;
  }

  function moveFocusStep(dir) {
    setGamepadActive(true);
    const focusables = [...document.querySelectorAll('a[href], button:not(:disabled), input:not(:disabled), [tabindex]:not([tabindex="-1"])')]
      .filter(isFocusableVisible);
    if (!focusables.length) return;
    const idx = focusables.indexOf(document.activeElement);
    const nextIdx = idx === -1
      ? (dir > 0 ? 0 : focusables.length - 1)
      : (idx + dir + focusables.length) % focusables.length;
    const target = focusables[nextIdx];
    target.focus({ preventScroll: true });
    if (
      target.id !== 'menu-toggle' &&
      !target.closest('.menu') &&
      window.getComputedStyle(target).position !== 'fixed' &&
      typeof target.scrollIntoView === 'function'
    ) {
      target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }

  document.addEventListener('pointerdown', () => setGamepadActive(false), { passive: true });
  document.addEventListener('keydown', (e) => {
    if (e.isTrusted) setGamepadActive(false);
  }, { passive: true });

  function dispatchKey(key, code) {
    setGamepadActive(true);
    const target = document.activeElement && document.activeElement !== document.body
      ? document.activeElement
      : document.body;
    const ev = new KeyboardEvent('keydown', {
      key,
      code,
      bubbles: true,
      cancelable: true
    });
    const notCancelled = target.dispatchEvent(ev);
    if (notCancelled && (key === ' ' || key === 'Enter') && (target.tagName === 'BUTTON' || target.tagName === 'A')) {
      target.click();
    }
  }

  function updateHold(id, pressed, now, canRepeat, key, code) {
    const prev = heldState.get(id);
    if (!pressed) {
      if (prev) heldState.delete(id);
      return;
    }
    if (!prev) {
      heldState.set(id, { nextRepeat: now + INITIAL_REPEAT_MS });
      dispatchKey(key, code);
      return;
    }
    if (canRepeat && now >= prev.nextRepeat) {
      prev.nextRepeat = now + REPEAT_INTERVAL_MS;
      dispatchKey(key, code);
    }
  }

  function clearPadState(padIndex) {
    seededPads.delete(padIndex);
    const prefix = `${padIndex}-`;
    for (const key of [...heldState.keys()]) {
      if (key.startsWith(prefix)) heldState.delete(key);
    }
  }

  function isPageActive() {
    if (document.hidden) return false;
    if (typeof document.hasFocus === 'function' && !document.hasFocus()) return false;
    return true;
  }

  function pausePolling() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (seededPads.size > 0 || heldState.size > 0) {
      skipHeldOnNextSeed = true;
    }
    heldState.clear();
    seededPads.clear();
  }

  function poll(now) {
    if (!isPageActive()) {
      pausePolling();
      return;
    }
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let hasConnected = false;

    for (let i = 0; i < pads.length; i += 1) {
      const pad = pads[i];
      if (!pad || !pad.connected) {
        clearPadState(i);
        continue;
      }
      hasConnected = true;

      const isFirstSeenForPad = !seededPads.has(i);
      if (isFirstSeenForPad) {
        seededPads.add(i);
        try {
          sessionStorage.setItem('rn_gamepad_seen', '1');
        } catch (err) {
          // Negeer opslagfouten
        }
      }
      const skipHeldNow = isFirstSeenForPad && skipHeldOnNextSeed;

      const axX = pad.axes && pad.axes.length > 0 ? pad.axes[0] : 0;
      const axY = pad.axes && pad.axes.length > 1 ? pad.axes[1] : 0;
      const absX = Math.abs(axX);
      const absY = Math.abs(axY);
      const stickLeft = absX > STICK_DEADZONE && absX >= absY && axX < 0;
      const stickRight = absX > STICK_DEADZONE && absX >= absY && axX > 0;
      const stickUp = absY > STICK_DEADZONE && absY > absX && axY < 0;
      const stickDown = absY > STICK_DEADZONE && absY > absX && axY > 0;

      const dirStates = {
        ArrowUp: Boolean(pad.buttons[12] && pad.buttons[12].pressed) || stickUp,
        ArrowDown: Boolean(pad.buttons[13] && pad.buttons[13].pressed) || stickDown,
        ArrowLeft: Boolean(pad.buttons[14] && pad.buttons[14].pressed) || stickLeft,
        ArrowRight: Boolean(pad.buttons[15] && pad.buttons[15].pressed) || stickRight
      };

      DIRECTION_BUTTONS.forEach(([, key, code]) => {
        if (skipHeldNow && dirStates[key]) {
          heldState.set(`${i}-${key}`, { nextRepeat: now + INITIAL_REPEAT_MS });
          return;
        }
        updateHold(`${i}-${key}`, dirStates[key], now, true, key, code);
      });

      ACTION_BUTTONS.forEach(([btnIdx, key, code]) => {
        const pressed = Boolean(pad.buttons[btnIdx] && pad.buttons[btnIdx].pressed);
        if (skipHeldNow && pressed) {
          heldState.set(`${i}-btn-${btnIdx}`, { nextRepeat: now + INITIAL_REPEAT_MS });
          return;
        }
        updateHold(`${i}-btn-${btnIdx}`, pressed, now, false, key, code);
      });

      const lbPressed = Boolean(pad.buttons[4] && pad.buttons[4].pressed);
      const rbPressed = Boolean(pad.buttons[5] && pad.buttons[5].pressed);
      const prevLb = heldState.get(`${i}-lb`);
      if (lbPressed && !prevLb) {
        heldState.set(`${i}-lb`, true);
        if (!skipHeldNow) moveFocusStep(-1);
      } else if (!lbPressed && prevLb) {
        heldState.delete(`${i}-lb`);
      }
      const prevRb = heldState.get(`${i}-rb`);
      if (rbPressed && !prevRb) {
        heldState.set(`${i}-rb`, true);
        if (!skipHeldNow) moveFocusStep(1);
      } else if (!rbPressed && prevRb) {
        heldState.delete(`${i}-rb`);
      }
    }

    if (hasConnected) {
      rafId = requestAnimationFrame(poll);
    } else {
      rafId = null;
      heldState.clear();
      seededPads.clear();
    }
  }

  function startPolling() {
    if (!isPageActive()) return;
    if (rafId === null) {
      rafId = requestAnimationFrame(poll);
    }
  }

  function resumePollingIfConnected() {
    if (!isPageActive()) return;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    if ([...pads].some((p) => p && p.connected)) {
      startPolling();
    }
  }

  window.addEventListener('gamepadconnected', startPolling);
  window.addEventListener('gamepaddisconnected', (e) => {
    if (e && e.gamepad && typeof e.gamepad.index === 'number') {
      clearPadState(e.gamepad.index);
    }
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    if (![...pads].some((p) => p && p.connected)) {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = null;
      heldState.clear();
      seededPads.clear();
      setGamepadActive(false);
    }
  });
  window.addEventListener('blur', pausePolling);
  window.addEventListener('focus', resumePollingIfConnected);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pausePolling();
    else resumePollingIfConnected();
  });

  const initialPads = navigator.getGamepads();
  if ([...initialPads].some((p) => p && p.connected)) {
    startPolling();
  }
})();
