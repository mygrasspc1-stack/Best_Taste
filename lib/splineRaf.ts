/**
 * The Spline scene injects an HTML overlay whose own script was written for a
 * standalone export (the whole viewport belongs to the scene):
 *
 *  - it starts a self-perpetuating `requestAnimationFrame(draw)` loop which
 *    keeps throwing on the missing `#title` element once the overlay is gone;
 *  - it registers global listeners (`wheel`, touch, pointer, keydown, …) that
 *    stay on `window`/`document` after the overlay is removed and then throw
 *    on detached nodes (e.g. the wheel handler reads `dialog.open`);
 *  - on `wheel` it calls `preventDefault()` + `stopImmediatePropagation()` to
 *    spin the black hole instead of letting the page scroll — which on our
 *    site would trap the visitor in the hero.
 *
 * `trapSceneAnimationLoop` guards the scene for as long as it is mounted:
 * it cancels the pending draw frame on release, tracks the listeners the
 * overlay registers on `window`/`document` and removes them on release, and
 * while the hero is in its normal (non-orbit) state lets wheel events through
 * to Lenis. The overlay's own cancel calls are skipped for that event (the
 * scene still spins with the wheel); Lenis's later calls still take effect.
 * In orbit mode the overlay marks `#home` inert, keeps the wheel for its zoom
 * control, and nothing is bypassed.
 */

type AnyListener = EventListenerOrEventListenerObject;
type ListenerOptions = boolean | AddEventListenerOptions | EventListenerOptions;

type ListenerRecord = {
  target: EventTarget;
  type: string;
  listener: AnyListener;
  options?: ListenerOptions;
};

const SCENE_EVENTS = new Set([
  'wheel',
  'touchstart',
  'touchmove',
  'touchend',
  'touchcancel',
  'pointermove',
  'pointerdown',
  'pointerup',
  'keydown',
  'keyup',
  'visibilitychange',
  'resize',
]);

let refs = 0;
let loopIds = new Set<number>();

let nativeRaf: typeof window.requestAnimationFrame | null = null;
let nativeCancel: typeof window.cancelAnimationFrame | null = null;
let patchedRaf: typeof window.requestAnimationFrame | null = null;

let nativeAddWindow: typeof window.addEventListener | null = null;
let nativeAddDocument: typeof document.addEventListener | null = null;
let patchedAddWindow: typeof window.addEventListener | null = null;
let patchedAddDocument: typeof document.addEventListener | null = null;
let records: ListenerRecord[] = [];
let wheelGuard: ((event: WheelEvent) => void) | null = null;

function isSceneDraw(cb: FrameRequestCallback): boolean {
  try {
    // The scene's draw function contains `advanceSpin(ms)`; nothing else does.
    return Function.prototype.toString.call(cb).includes('advanceSpin(ms)');
  } catch {
    return false;
  }
}

/**
 * On the home page a wheel over the hero should scroll the page and still
 * spin the scene. The overlay's handler runs first (window capture) and calls
 * `preventDefault()` + `stopImmediatePropagation()`. For events that start in
 * the hero's normal state, make that first pair of calls a no-op; any later
 * call (Lenis stopping the native scroll, etc.) is forwarded as usual.
 */
function bypassOverlayCancel(event: WheelEvent): void {
  const nativePrevent = event.preventDefault;
  const nativeStop = event.stopImmediatePropagation;
  let prevented = 0;
  let stopped = 0;

  try {
    Object.defineProperty(event, 'preventDefault', {
      configurable: true,
      value: () => {
        prevented += 1;
        if (prevented > 1) nativePrevent.call(event);
      },
    });
    Object.defineProperty(event, 'stopImmediatePropagation', {
      configurable: true,
      value: () => {
        stopped += 1;
        if (stopped > 1) nativeStop.call(event);
      },
    });
  } catch {
    /* non-extensible event: leave it to the browser */
  }
}

function onWheelCapture(event: WheelEvent): void {
  const stage = document.querySelector('.hero-stage');
  if (!stage) return;
  const home = stage.querySelector('#home') as (HTMLElement & { inert?: boolean }) | null;
  // No overlay yet, orbit mode, or a modal dialog is open: leave the event alone.
  if (!home || home.inert) return;
  if (stage.querySelector('dialog[open]')) return;
  bypassOverlayCancel(event);
}

function recordListener(target: EventTarget, type: string, listener: unknown, options?: ListenerOptions): void {
  if (typeof listener !== 'function' && (typeof listener !== 'object' || listener === null)) return;
  if (!SCENE_EVENTS.has(type)) return;
  records.push({ target, type, listener: listener as AnyListener, options });
}

export function trapSceneAnimationLoop(): () => void {
  if (typeof window === 'undefined' || typeof Function.prototype.toString !== 'function') {
    return () => {};
  }

  if (refs === 0) {
    /* ---- requestAnimationFrame guard ---- */
    nativeRaf = window.requestAnimationFrame.bind(window);
    nativeCancel = window.cancelAnimationFrame.bind(window);
    loopIds = new Set<number>();

    const raf = ((cb: FrameRequestCallback) => {
      let id = 0;
      id = nativeRaf!((time: number) => {
        loopIds.delete(id);
        cb(time);
      });
      if (isSceneDraw(cb)) loopIds.add(id);
      return id;
    }) as typeof window.requestAnimationFrame;

    patchedRaf = raf;
    window.requestAnimationFrame = raf;

    /* ---- global listener tracking ---- */
    records = [];
    nativeAddWindow = window.addEventListener.bind(window);
    nativeAddDocument = document.addEventListener.bind(document);

    const addWindow = function (type: string, listener: AnyListener | null, options?: ListenerOptions) {
      recordListener(window, type, listener, options);
      return nativeAddWindow!(type, listener as EventListenerOrEventListenerObject, options as boolean | AddEventListenerOptions | undefined);
    } as typeof window.addEventListener;
    const addDocument = function (type: string, listener: AnyListener | null, options?: ListenerOptions) {
      recordListener(document, type, listener, options);
      return nativeAddDocument!(type, listener as EventListenerOrEventListenerObject, options as boolean | AddEventListenerOptions | undefined);
    } as typeof document.addEventListener;

    patchedAddWindow = addWindow;
    patchedAddDocument = addDocument;
    window.addEventListener = addWindow;
    document.addEventListener = addDocument;

    /* ---- wheel pass-through for the scrollable page ---- */
    wheelGuard = onWheelCapture;
    nativeAddWindow('wheel', wheelGuard as EventListener, { capture: true, passive: true });
  }

  refs += 1;
  let released = false;

  return () => {
    if (released) return;
    released = true;
    refs -= 1;
    if (refs > 0) return;

    loopIds.forEach((id) => nativeCancel?.(id));
    loopIds.clear();

    if (nativeAddWindow && wheelGuard) {
      nativeAddWindow('wheel', wheelGuard as EventListener, { capture: true });
    }
    wheelGuard = null;

    // Remove the overlay's global listeners while their nodes are still alive
    // (the layout effect cleanup runs before React detaches the overlay DOM).
    records.forEach(({ target, type, listener, options }) => {
      try {
        target.removeEventListener(type, listener, options as boolean | EventListenerOptions | undefined);
      } catch {
        /* ignore */
      }
    });
    records = [];

    if (nativeRaf && window.requestAnimationFrame === patchedRaf) {
      window.requestAnimationFrame = nativeRaf;
    }
    if (nativeAddWindow && window.addEventListener === patchedAddWindow) {
      window.addEventListener = nativeAddWindow;
    }
    if (nativeAddDocument && document.addEventListener === patchedAddDocument) {
      document.addEventListener = nativeAddDocument;
    }
    nativeRaf = null;
    nativeCancel = null;
    patchedRaf = null;
    nativeAddWindow = null;
    nativeAddDocument = null;
    patchedAddWindow = null;
    patchedAddDocument = null;
  };
}
