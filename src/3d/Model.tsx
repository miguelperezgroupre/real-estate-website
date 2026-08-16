import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Box3, Vector3, MeshStandardMaterial } from "three";
import type { Group, Mesh, Object3D } from "three";
import { sampleModel, BRAND } from "./sequence";
import { progress, hashUnit } from "../scroll/progress";

export const HERO_MODEL_URL = "public/3d/models/hero.glb";

/* --------------------------------------------------------------- parts */

interface Part {
  object: Object3D;
  home: Vector3;
  /** Unit direction this part flies along when scattering. */
  dir: Vector3;
  seed: number;
}

/**
 * Collect every mesh as an independently animatable part, remembering its
 * rest transform. Scatter direction is derived from the part's own offset from
 * the model centre, so pieces explode outward along the form rather than in
 * arbitrary directions — reads as controlled disassembly, not debris.
 */
function collectParts(root: Object3D): Part[] {
  const parts: Part[] = [];
  const centre = new Box3().setFromObject(root).getCenter(new Vector3());
  let i = 0;
  root.traverse((child) => {
    const mesh = child as Mesh;
    if (!mesh.isMesh) return;
    const home = mesh.position.clone();
    const world = mesh.getWorldPosition(new Vector3());
    const dir = world.sub(centre);
    if (dir.lengthSq() < 1e-6) dir.set(hashUnit(i, 1), hashUnit(i, 2), hashUnit(i, 3));
    dir.normalize();
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parts.push({ object: mesh, home, dir, seed: i++ });
  });
  return parts;
}

/**
 * Drive the group transform from MODEL_TRACK, and displace individual parts by
 * the track's scatter value. Because parts are addressed individually, a later
 * brief ("these three pieces peel off toward camera") is a change to this
 * function, not a rebuild.
 */
function useParts(group: React.RefObject<Group | null>, partsRef: React.RefObject<Part[]>) {
  useFrame(() => {
    const g = group.current;
    if (!g) return;
    const p = progress.smooth;
    const m = sampleModel(p);

    g.position.set(m.position[0], m.position[1], m.position[2]);
    g.rotation.set(m.rotation[0], m.rotation[1], m.rotation[2]);
    g.scale.setScalar(m.scale);

    const parts = partsRef.current;
    if (!parts || !parts.length) return;

    // Reduced motion keeps the model assembled — it still renders, it simply
    // does not fly apart.
    const scatter = progress.reduced ? 0 : m.scatter * (progress.compact ? 0.55 : 1);
    const spin = progress.reduced ? 0 : scatter;

    for (const part of parts) {
      const reach = 0.55 + Math.abs(hashUnit(part.seed, 7)) * 1.5;
      const d = scatter * reach;
      part.object.position.set(
        part.home.x + part.dir.x * d,
        part.home.y + part.dir.y * d,
        part.home.z + part.dir.z * d,
      );
      part.object.rotation.set(
        hashUnit(part.seed, 11) * spin * 0.9,
        hashUnit(part.seed, 13) * spin * 1.3,
        hashUnit(part.seed, 17) * spin * 0.6,
      );
    }
  });
}

/* ------------------------------------------------------------ GLB model */

function GlbModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const group = useRef<Group>(null);
  const partsRef = useRef<Part[]>([]);

  // Normalise: centre at the origin and fit to a predictable size, so swapping
  // in a different GLB does not require retuning the whole camera track.
  const prepared = useMemo(() => {
    const clone = scene.clone(true);
    const box = new Box3().setFromObject(clone);
    const size = box.getSize(new Vector3());
    const centre = box.getCenter(new Vector3());
    const longest = Math.max(size.x, size.y, size.z) || 1;
    clone.position.sub(centre);
    clone.scale.setScalar(2.6 / longest);
    return clone;
  }, [scene]);

  useEffect(() => {
    partsRef.current = collectParts(prepared);
  }, [prepared]);

  useParts(group, partsRef);

  return (
    <group ref={group}>
      <primitive object={prepared} />
    </group>
  );
}

/* ------------------------------------------------------ procedural stand-in */

/**
 * Shown until a GLB is dropped in. Deliberately architectural — stacked floor
 * plates with a glazed core, so the scene reads as a tower rather than as a
 * placeholder cube, and so the scatter choreography can be judged for real.
 */
function ProceduralModel() {
  const group = useRef<Group>(null);
  const partsRef = useRef<Part[]>([]);
  const inner = useRef<Group>(null);

  const slabs = useMemo(() => {
    const out: { y: number; w: number; d: number; h: number; glass: boolean }[] = [];
    const floors = 13;
    for (let i = 0; i < floors; i++) {
      const t = i / (floors - 1);
      const taper = 1 - t * 0.34;
      out.push({
        y: -1.25 + i * 0.21,
        w: 1.5 * taper,
        d: 1.1 * taper,
        h: i % 3 === 0 ? 0.075 : 0.05,
        glass: i % 3 !== 0,
      });
    }
    return out;
  }, []);

  const materials = useMemo(
    () => ({
      stone: new MeshStandardMaterial({ color: "#EFE7DA", roughness: 0.62, metalness: 0.05 }),
      glass: new MeshStandardMaterial({
        color: "#1C3B42",
        roughness: 0.08,
        metalness: 0.92,
        envMapIntensity: 1.7,
      }),
      core: new MeshStandardMaterial({ color: BRAND.gold, roughness: 0.28, metalness: 1.0, envMapIntensity: 1.5 }),
    }),
    [],
  );

  useEffect(() => {
    if (inner.current) partsRef.current = collectParts(inner.current);
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useParts(group, partsRef);

  return (
    <group ref={group}>
      <group ref={inner}>
        {slabs.map((s, i) => (
          <mesh key={i} position={[0, s.y, 0]} material={s.glass ? materials.glass : materials.stone} castShadow receiveShadow>
            <boxGeometry args={[s.w, s.h, s.d]} />
          </mesh>
        ))}
        <mesh position={[0, 0, 0]} material={materials.core} castShadow>
          <boxGeometry args={[0.16, 2.75, 0.16]} />
        </mesh>
      </group>
    </group>
  );
}

/* --------------------------------------------------------------- switch */

/**
 * Probe for the GLB before attempting to load it. useGLTF suspends and then
 * throws on a 404, which would take the whole canvas down with it; a HEAD
 * request keeps the failure quiet and the fallback graceful.
 */
export function Model({ url = HERO_MODEL_URL }: { url?: string }) {
  const [hasGlb, setHasGlb] = useState<boolean | null>(null);

  useEffect(() => {
    let alive = true;
    fetch(url, { method: "HEAD" })
      .then((r) => alive && setHasGlb(r.ok))
      .catch(() => alive && setHasGlb(false));
    return () => {
      alive = false;
    };
  }, [url]);

  if (hasGlb === null) return null;
  return hasGlb ? <GlbModel url={url} /> : <ProceduralModel />;
}
