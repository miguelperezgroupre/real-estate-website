import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { ACESFilmicToneMapping, SRGBColorSpace } from "three";
import { useFrame } from "@react-three/fiber";
import { Lighting } from "./Lighting";
import { CameraRig } from "./CameraRig";
import { Model } from "./Model";
import { sampleLight, BRAND } from "./sequence";
import { progress } from "../scroll/progress";

/** Exposure rides the timeline, so the sequence can breathe light. */
function Exposure() {
  useFrame(({ gl }) => {
    gl.toneMappingExposure = sampleLight(progress.smooth).exposure;
  });
  return null;
}

/**
 * Contact shadow ground. A cheap plane catching the key light does more for
 * perceived grounding than any amount of extra light, and costs one draw call.
 */
function Ground() {
  if (progress.compact) return null;
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.55, 0]} receiveShadow>
      <planeGeometry args={[26, 26]} />
      <shadowMaterial opacity={0.42} />
    </mesh>
  );
}

export function Scene({ debug = false }: { debug?: boolean }) {
  // Cap DPR hard. Retina at full ratio quadruples fragment cost for a
  // background element nobody inspects pixel-for-pixel.
  const dpr = useMemo<[number, number]>(() => (progress.compact ? [1, 1.4] : [1, 1.85]), []);

  return (
    <Canvas
      dpr={dpr}
      shadows={!progress.compact}
      gl={{
        antialias: !progress.compact,
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
      }}
      camera={{ position: [0, 0.75, 8.2], fov: 38, near: 0.1, far: 60 }}
      onCreated={({ gl }) => {
        gl.toneMapping = ACESFilmicToneMapping;
        gl.toneMappingExposure = 0.85;
        gl.outputColorSpace = SRGBColorSpace;
      }}
      style={{ position: "absolute", inset: 0 }}
    >
      <color attach="background" args={[BRAND.onyx]} />
      <fog attach="fog" args={[BRAND.onyx, 9, 22]} />

      <Exposure />
      <CameraRig />
      <Lighting debug={debug} />

      <Suspense fallback={null}>
        <Model />
      </Suspense>

      <Ground />
    </Canvas>
  );
}
