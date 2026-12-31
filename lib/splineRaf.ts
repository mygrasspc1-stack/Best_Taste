/**
 * The Spline scene injects an HTML overlay whose own script starts a
 * self-perpetuating `requestAnimationFrame(draw)` loop. Removing the overlay
 * (leaving the home page) does not stop that loop, so its next frame throws on
 * the missing `#title` element and keeps firing forever.
 *
 * While the scene is mounted we wrap `requestAnimationFrame` and remember the
 * ids of that loop's pending frame. Releasing the guard (on unmount) cancels
 * the pending frame so the loop stops cleanly. Other animation frames are
 * left untouched; if the scene script ever changes shape, the guard simply
 * becomes a no-op.
 */

let refs = 0;
let loopIds = new Set<number>();
let nativeRaf: typeof window.requestAnimationFrame | null = null;
let nativeCancel: typeof window.cancelAnimationFrame | null = null;
let patchedRaf: typeof window.requestAnimationFrame | null = null;

function isSceneDraw(cb: FrameRequestCallback): boolean {
  try {
    // The scene's draw function contains `advanceSpin(ms)`; nothing else does.
    return Function.prototype.toString.call(cb).includes('advanceSpin(ms)');
  } catch {
    return false;
  }
}

export function trapSceneAnimationLoop(): () => void {
  if (typeof window === 'undefined' || typeof Function.prototype.toString !== 'function') {
    return () => {};
  }

  if (refs === 0) {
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
    if (nativeRaf && window.requestAnimationFrame === patchedRaf) {
      window.requestAnimationFrame = nativeRaf;
    }
    nativeRaf = null;
    nativeCancel = null;
    patchedRaf = null;
  };
}
