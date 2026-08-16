import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import type { DirectionalLight, PointLight } from "three";
import { sampleLight, BRAND } from "./sequence";
import { progress } from "../scroll/progress";

/**
 * Cinematic three-point rig plus a procedural environment.
 *
 * The environment is built from Lightformers rather than a preset HDR, for two
 * reasons: drei's presets fetch from a CDN (unavailable here, and a hard
 * dependency on someone else's uptime in production), and hand-placed
 * lightformers give control over exactly where the speculars land on glass and
 * polished stone — which is what sells a premium material read.
 *
 * The dark-GLB problem is addressed at the root: a real environment map so PBR
 * materials have something to reflect, sane tone mapping and exposure on the
 * renderer, and soft fill from behind. Not by parking a bright light in front
 * of the model, which flattens form and kills the specular story.
 */
export function Lighting({ debug = false }: { debug?: boolean }) {
  const key = useRef<DirectionalLight>(null);
  const rim = useRef<PointLight>(null);

  useFrame(() => {
    const l = sampleLight(progress.smooth);
    if (key.current) key.current.intensity = l.key;
    if (rim.current) rim.current.intensity = l.rim;
  });

  const shadows = !progress.compact;

  return (
    <>
      {/* Ambient floor so shadow interiors never crush to pure black. */}
      <ambientLight intensity={0.35} color={BRAND.ivory} />

      {/* Key — warm, high and off-axis, like late sun off the Atlantic. */}
      <directionalLight
        ref={key}
        position={[4.5, 6.5, 3.5]}
        intensity={1.8}
        color="#FFE6C4"
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      >
        <orthographicCamera attach="shadow-camera" args={[-6, 6, 6, -6, 0.5, 25]} />
      </directionalLight>

      {/* Rim — Florida teal from below/behind, the water bounce. Separates the
          silhouette from the onyx background without lifting the whole frame. */}
      <pointLight ref={rim} position={[-4, -1.5, -3.5]} intensity={2.2} color={BRAND.teal} distance={18} decay={2} />

      {/* Champagne kicker, very low intensity — gold stays an accent. */}
      <pointLight position={[3.2, 1.2, -2.6]} intensity={0.7} color={BRAND.gold} distance={12} decay={2} />

      <Environment resolution={progress.compact ? 128 : 256} frames={1} background={false}>
        {/* Broad soft top — the sky. */}
        <Lightformer form="rect" intensity={1.1} color="#BFD9E8" scale={[10, 10, 1]} position={[0, 6, -2]} rotation={[-Math.PI / 2, 0, 0]} />
        {/* Warm horizon band — sunset side. */}
        <Lightformer form="rect" intensity={2.2} color="#FFC98A" scale={[8, 2.2, 1]} position={[5, 0.6, 1]} rotation={[0, -Math.PI / 2, 0]} />
        {/* Cool water bounce from below. */}
        <Lightformer form="rect" intensity={1.0} color={BRAND.teal} scale={[9, 3, 1]} position={[-4.5, -2.2, 1]} rotation={[0, Math.PI / 2, 0]} />
        {/* Tight speculars — these are what read as "glass" on edges. */}
        <Lightformer form="ring" intensity={2.6} color={BRAND.ivory} scale={2.4} position={[-2.4, 2.6, 3.2]} />
        <Lightformer form="circle" intensity={1.4} color="#FFFFFF" scale={1.6} position={[2.8, 3.2, 2.4]} />
      </Environment>

      {debug && <axesHelper args={[2]} />}
    </>
  );
}
