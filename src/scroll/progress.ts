/**
 * Scroll bridge.
 *
 * Motion's useScroll produces the progress MotionValue; we mirror it into a
 * plain mutable store that the render loop reads inside useFrame. Crossing
 * into the WebGL scene this way means scrolling never triggers a React
 * re-render — the r3f loop simply reads the latest number each frame.
 */

export interface ProgressStore {
  /** 0 → 1 across the sticky sequence. */
  current: number;
  /** Smoothed follower — damped toward `current` each frame. */
  smooth: number;
  /** True when the user prefers reduced motion. */
  reduced: boolean;
  /** True on small/low-power devices. */
  compact: boolean;
}

export const progress: ProgressStore = {
  current: 0,
  smooth: 0,
  reduced: false,
  compact: false,
};

/**
 * Frame-rate independent damping. Without this, a trackpad fling snaps the
 * camera; with it the camera carries weight, which is most of what makes the
 * movement read as cinematic rather than mechanical.
 */
export function dampProgress(delta: number) {
  const lambda = progress.reduced ? 60 : 6.5;
  const t = 1 - Math.exp(-lambda * Math.min(delta, 0.05));
  progress.smooth += (progress.current - progress.smooth) * t;
  return progress.smooth;
}

export function initEnvironment() {
  if (typeof window === "undefined") return;
  progress.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const smallViewport = window.matchMedia("(max-width: 860px)").matches;
  const fewCores = (navigator.hardwareConcurrency ?? 8) <= 4;
  progress.compact = smallViewport || fewCores;
}

/** Deterministic per-part pseudo-random in [-1, 1] — stable across reloads. */
export function hashUnit(seed: number, salt = 0) {
  const x = Math.sin(seed * 127.1 + salt * 311.7) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}
