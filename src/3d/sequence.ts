/**
 * The cinematic timeline.
 *
 * Everything that moves — camera, model, parts, typography — reads its values
 * from this file. It is the single tuning surface: when the motion reference
 * lands at public/video/motion-reference.mp4, scrub it and adjust the numbers
 * here. No component needs editing to re-time the experience.
 *
 * Progress `p` runs 0 → 1 across the sticky scroll container.
 */

export type Vec3 = [number, number, number];

/* ---------------------------------------------------------------- easing */

export const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/** Slow settle — good for camera arrivals. */
export const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);

/** Gentle both ends, long middle — the "drifting dolly" feel. */
export const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

export type Easing = (t: number) => number;

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const lerp3 = (a: Vec3, b: Vec3, t: number): Vec3 => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
  lerp(a[2], b[2], t),
];

/** Normalise progress across a sub-range — the useTransform equivalent. */
export const range = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));

/* ------------------------------------------------------------- keyframes */

export interface CameraKey {
  at: number;
  position: Vec3;
  /** World-space point the camera aims at. */
  target: Vec3;
  fov: number;
  ease?: Easing;
}

export interface ModelKey {
  at: number;
  position: Vec3;
  rotation: Vec3;
  scale: number;
  /** 0 = assembled, 1 = fully scattered. Drives per-part displacement. */
  scatter: number;
  ease?: Easing;
}

export interface LightKey {
  at: number;
  /** Overall exposure — cinematic dimming/lifting across the sequence. */
  exposure: number;
  /** Key light intensity. */
  key: number;
  /** Teal rim intensity — the South Florida water bounce. */
  rim: number;
  ease?: Easing;
}

export interface Beat {
  id: string;
  eyebrow?: string;
  headline: string;
  emphasis?: string;
  body?: string;
  /** [fade-in start, fully in, starts out, fully out] in progress units. */
  window: [number, number, number, number];
}

/* ----------------------------------------------------------------- tracks
 *
 * Camera path. Beats follow the brief's structure: establish, push in, change
 * angle, move through/around, then hand off to the next scene. Values are
 * deliberately restrained — a slow architectural dolly, not a fly-through.
 */
export const CAMERA_TRACK: CameraKey[] = [
  { at: 0.00, position: [0, 0.75, 8.2], target: [0, 0, 0], fov: 38, ease: easeInOutSine },
  { at: 0.25, position: [0.4, 0.55, 5.4], target: [0, 0.05, 0], fov: 40, ease: easeInOutSine },
  { at: 0.50, position: [3.1, 1.15, 3.0], target: [0, 0.1, 0], fov: 44, ease: easeInOutCubic },
  { at: 0.75, position: [1.2, -0.35, 1.35], target: [-0.2, 0.15, 0], fov: 52, ease: easeInOutCubic },
  { at: 1.00, position: [-0.6, 1.9, 6.6], target: [0, -0.35, 0], fov: 40, ease: easeOutQuint },
];

/** Model path — counter-rotates against the camera so parallax reads deeper. */
export const MODEL_TRACK: ModelKey[] = [
  { at: 0.00, position: [0, -0.15, 0], rotation: [0, -0.5, 0], scale: 1.0, scatter: 0.0, ease: easeInOutSine },
  { at: 0.25, position: [0, -0.05, 0], rotation: [0, 0.15, 0], scale: 1.04, scatter: 0.05, ease: easeInOutSine },
  { at: 0.50, position: [0, 0.0, 0], rotation: [0.05, 0.85, 0], scale: 1.08, scatter: 0.55, ease: easeInOutCubic },
  { at: 0.75, position: [0, 0.05, 0], rotation: [0.02, 1.5, 0], scale: 1.05, scatter: 0.85, ease: easeInOutCubic },
  { at: 1.00, position: [0, -0.1, 0], rotation: [0, 2.35, 0], scale: 1.0, scatter: 0.0, ease: easeOutQuint },
];

/** Lighting — dusk arrival, brightest through the mid push, settling warm. */
export const LIGHT_TRACK: LightKey[] = [
  { at: 0.00, exposure: 0.85, key: 1.5, rim: 1.6, ease: easeInOutSine },
  { at: 0.35, exposure: 1.05, key: 2.1, rim: 2.3, ease: easeInOutSine },
  { at: 0.70, exposure: 1.15, key: 2.4, rim: 3.0, ease: easeInOutCubic },
  { at: 1.00, exposure: 0.95, key: 1.8, rim: 2.0, ease: easeOutQuint },
];

/** Editorial copy, timed to the camera beats. */
export const BEATS: Beat[] = [
  {
    id: "hero",
    eyebrow: "Miguel Perez",
    headline: "South Florida",
    emphasis: "Elevated",
    body: "Miami · Sunny Isles · Brickell · Fort Lauderdale",
    window: [0.0, 0.0, 0.14, 0.28],
  },
  {
    id: "perspective",
    eyebrow: "The Practice",
    headline: "A different perspective",
    emphasis: "on where you live",
    body: "Representation built on discretion, market intelligence, and access that never reaches a public feed.",
    window: [0.30, 0.40, 0.52, 0.62],
  },
  {
    id: "collection",
    eyebrow: "The Collection",
    headline: "Waterfront estates",
    emphasis: "and sky residences",
    body: "From the barrier islands to the Gables canopy — nine coastal markets, one standard.",
    window: [0.64, 0.72, 0.84, 0.92],
  },
];

/* --------------------------------------------------------------- sampling */

interface Keyed { at: number; ease?: Easing }

/** Find the bracketing keys for `p` and return the eased blend factor. */
function bracket<T extends Keyed>(track: T[], p: number): { a: T; b: T; t: number } {
  if (p <= track[0].at) return { a: track[0], b: track[0], t: 0 };
  const last = track[track.length - 1];
  if (p >= last.at) return { a: last, b: last, t: 0 };
  let i = 0;
  while (i < track.length - 2 && p > track[i + 1].at) i++;
  const a = track[i];
  const b = track[i + 1];
  const raw = (p - a.at) / (b.at - a.at);
  const ease = b.ease ?? easeInOutCubic;
  return { a, b, t: ease(clamp01(raw)) };
}

export function sampleCamera(p: number) {
  const { a, b, t } = bracket(CAMERA_TRACK, p);
  return {
    position: lerp3(a.position, b.position, t),
    target: lerp3(a.target, b.target, t),
    fov: lerp(a.fov, b.fov, t),
  };
}

export function sampleModel(p: number) {
  const { a, b, t } = bracket(MODEL_TRACK, p);
  return {
    position: lerp3(a.position, b.position, t),
    rotation: lerp3(a.rotation, b.rotation, t),
    scale: lerp(a.scale, b.scale, t),
    scatter: lerp(a.scatter, b.scatter, t),
  };
}

export function sampleLight(p: number) {
  const { a, b, t } = bracket(LIGHT_TRACK, p);
  return {
    exposure: lerp(a.exposure, b.exposure, t),
    key: lerp(a.key, b.key, t),
    rim: lerp(a.rim, b.rim, t),
  };
}

/** Opacity + drift for a copy beat at progress `p`. */
export function sampleBeat(beat: Beat, p: number) {
  const [inStart, inEnd, outStart, outEnd] = beat.window;
  const appear = range(p, inStart, inEnd);
  const depart = range(p, outStart, outEnd);
  const opacity = easeInOutCubic(appear) * (1 - easeInOutCubic(depart));
  // Rises in, continues rising out — never reverses direction.
  const y = (1 - easeInOutCubic(appear)) * 34 - easeInOutCubic(depart) * 46;
  return { opacity, y, active: opacity > 0.01 };
}

/* ------------------------------------------------------------ brand + env */

export const BRAND = {
  onyx: "#111111",
  charcoal: "#1A1A1A",
  teal: "#0F6C73",
  ivory: "#FFF4E5",
  gold: "#D9B382",
} as const;

/** Total scroll length of the sticky sequence, in viewport heights. */
export const SEQUENCE_VH = 460;
export const SEQUENCE_VH_MOBILE = 320;
