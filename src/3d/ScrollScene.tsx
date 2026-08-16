import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent, motion, useTransform } from "motion/react";
import { Scene } from "./Scene";
import { Debug } from "./Debug";
import { BEATS, sampleBeat, SEQUENCE_VH, SEQUENCE_VH_MOBILE, BRAND, clamp01 } from "./sequence";
import { progress, initEnvironment } from "../scroll/progress";

/**
 * The sticky cinematic sequence.
 *
 * A tall scroll container with a 100vh sticky viewport; scroll position is the
 * animation timeline. Motion's useScroll supplies progress, which is mirrored
 * into the shared store for the WebGL loop and consumed directly by
 * useTransform for the DOM typography — so both halves read one clock.
 */
/**
 * The page has a sticky header that occupies flow space, so a naive 100vh
 * sticky child starts below it and runs past the fold — the headline gets
 * clipped at scroll 0, which is the one frame that matters most. Measure the
 * header and fit the scene to the genuinely visible area instead.
 */
function useStickyInset() {
  const [inset, setInset] = useState(0);
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;
    const measure = () => setInset(Math.round(header.getBoundingClientRect().height));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(header);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);
  return inset;
}

export function ScrollScene({ debug = false }: { debug?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inset = useStickyInset();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progress.current = v;
  });

  useEffect(() => {
    initEnvironment();
    progress.current = scrollYProgress.get();
    progress.smooth = progress.current;
  }, [scrollYProgress]);

  const height = progress.compact ? SEQUENCE_VH_MOBILE : SEQUENCE_VH;

  // Hand-off veil: the sequence dissolves into the page beneath it rather than
  // ending on a cut.
  // Function form throughout: the array form is not clamping reliably here,
  // and an explicit mapping keeps every transform in the file consistent.
  const veil = useTransform(scrollYProgress, (p) => clamp01((p - 0.88) / 0.12));

  return (
    <section
      ref={ref}
      data-sfe-experience
      style={{ position: "relative", height: `${height}vh`, background: BRAND.onyx }}
    >
      <div
        style={{
          position: "sticky",
          top: inset,
          height: `calc(100dvh - ${inset}px)`,
          overflow: "hidden",
        }}
      >
        <Scene debug={debug} />

        {/* Legibility scrim — a soft vertical gradient, never a panel behind
            the type. The 3D scene stays the dominant read. */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background:
              "linear-gradient(180deg, rgba(17,17,17,.66) 0%, rgba(17,17,17,.12) 38%, rgba(17,17,17,.20) 62%, rgba(17,17,17,.80) 100%)",
          }}
        />

        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {BEATS.map((beat) => (
            <BeatCopy key={beat.id} beat={beat} scrollYProgress={scrollYProgress} />
          ))}
        </div>

        <motion.div
          aria-hidden
          style={{ position: "absolute", inset: 0, background: BRAND.onyx, opacity: veil, pointerEvents: "none" }}
        />

        <ScrollCue scrollYProgress={scrollYProgress} />
        {debug && <Debug scrollYProgress={scrollYProgress} />}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- typography */

type MV = ReturnType<typeof useScroll>["scrollYProgress"];

function BeatCopy({ beat, scrollYProgress }: { beat: typeof BEATS[number]; scrollYProgress: MV }) {
  const opacity = useTransform(scrollYProgress, (p) => sampleBeat(beat, p).opacity);
  const y = useTransform(scrollYProgress, (p) => sampleBeat(beat, p).y);

  return (
    <motion.div
      style={{
        opacity,
        y,
        position: "absolute",
        left: "6vw",
        right: "6vw",
        bottom: "16vh",
        willChange: "transform, opacity",
      }}
    >
      {beat.eyebrow && (
        <div
          style={{
            fontFamily: "Cairo, system-ui, sans-serif",
            fontSize: 11,
            letterSpacing: ".34em",
            textTransform: "uppercase",
            color: BRAND.gold,
            marginBottom: 24,
          }}
        >
          {beat.eyebrow}
        </div>
      )}
      <h2
        style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontWeight: 400,
          fontSize: "clamp(46px, 8.4vw, 142px)",
          lineHeight: 0.9,
          letterSpacing: "-.03em",
          color: BRAND.ivory,
          margin: 0,
          textWrap: "balance",
        }}
      >
        {beat.headline}
        {beat.emphasis && (
          <>
            <br />
            <em style={{ fontStyle: "italic" }}>{beat.emphasis}</em>
          </>
        )}
      </h2>
      {beat.body && (
        <p
          style={{
            fontFamily: "Cairo, system-ui, sans-serif",
            maxWidth: 560,
            fontSize: 17,
            lineHeight: 1.7,
            color: "rgba(255,244,229,.74)",
            margin: "28px 0 0",
          }}
        >
          {beat.body}
        </p>
      )}
    </motion.div>
  );
}

function ScrollCue({ scrollYProgress }: { scrollYProgress: MV }) {
  const opacity = useTransform(scrollYProgress, (p) => 1 - clamp01(p / 0.06));
  return (
    <motion.div
      aria-hidden
      style={{
        opacity,
        position: "absolute",
        left: "50%",
        bottom: 34,
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        pointerEvents: "none",
      }}
    >
      <span
        style={{
          fontFamily: "Cairo, system-ui, sans-serif",
          fontSize: 10,
          letterSpacing: ".34em",
          color: "rgba(255,244,229,.55)",
        }}
      >
        SCROLL
      </span>
      <span
        style={{
          width: 1,
          height: 54,
          background: `linear-gradient(180deg, ${BRAND.gold}, rgba(217,179,130,0))`,
        }}
      />
    </motion.div>
  );
}
