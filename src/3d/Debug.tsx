import { useEffect, useState } from "react";
import { useMotionValueEvent } from "motion/react";
import type { useScroll } from "motion/react";
import { sampleCamera, sampleModel, sampleLight } from "./sequence";
import { progress } from "../scroll/progress";

type MV = ReturnType<typeof useScroll>["scrollYProgress"];

const fmt = (v: number) => v.toFixed(2).padStart(6);
const fmt3 = (v: [number, number, number]) => `${fmt(v[0])} ${fmt(v[1])} ${fmt(v[2])}`;

/**
 * Development inspector. Enabled by `?debug` or a `sfe-debug` localStorage key
 * — never by default, and tree-shaken out of production builds via the
 * import.meta.env.DEV guard in main.tsx.
 */
export function Debug({ scrollYProgress }: { scrollYProgress: MV }) {
  const [p, setP] = useState(0);
  const [fps, setFps] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", setP);

  useEffect(() => {
    let frames = 0;
    let last = performance.now();
    let raf = 0;
    const tick = () => {
      frames++;
      const now = performance.now();
      if (now - last >= 500) {
        setFps(Math.round((frames * 1000) / (now - last)));
        frames = 0;
        last = now;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const cam = sampleCamera(progress.smooth);
  const mod = sampleModel(progress.smooth);
  const lit = sampleLight(progress.smooth);

  return (
    <div
      style={{
        position: "absolute",
        top: 12,
        left: 12,
        zIndex: 50,
        font: "11px/1.55 ui-monospace, SFMono-Regular, Menlo, monospace",
        color: "#B8FFD9",
        background: "rgba(0,0,0,.74)",
        border: "1px solid rgba(184,255,217,.28)",
        borderRadius: 6,
        padding: "10px 12px",
        whiteSpace: "pre",
        pointerEvents: "none",
      }}
    >
      {[
        `fps       ${String(fps).padStart(6)}`,
        `scroll    ${fmt(p)}   smooth ${fmt(progress.smooth)}`,
        `reduced   ${String(progress.reduced).padStart(6)}   compact ${String(progress.compact)}`,
        `—`,
        `cam pos   ${fmt3(cam.position)}`,
        `cam look  ${fmt3(cam.target)}`,
        `cam fov   ${fmt(cam.fov)}`,
        `—`,
        `mdl pos   ${fmt3(mod.position)}`,
        `mdl rot   ${fmt3(mod.rotation)}`,
        `mdl scale ${fmt(mod.scale)}   scatter ${fmt(mod.scatter)}`,
        `—`,
        `exposure  ${fmt(lit.exposure)}   key ${fmt(lit.key)}   rim ${fmt(lit.rim)}`,
      ].join("\n")}
    </div>
  );
}

export function debugEnabled() {
  if (typeof window === "undefined") return false;
  const qs = new URLSearchParams(window.location.search);
  return qs.has("debug") || window.localStorage.getItem("sfe-debug") === "1";
}
