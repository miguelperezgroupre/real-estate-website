import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Vector3 } from "three";
import type { PerspectiveCamera } from "three";
import { sampleCamera } from "./sequence";
import { dampProgress, progress } from "../scroll/progress";

/**
 * Scroll-driven camera.
 *
 * The camera genuinely moves through the scene — position, aim and focal
 * length are all sampled from CAMERA_TRACK each frame. Nothing is hard-coded
 * in JSX; re-timing the move means editing sequence.ts alone.
 *
 * A small pointer-parallax offset rides on top of the scroll position. It is
 * deliberately tiny (and disabled on touch and under reduced motion) — enough
 * that the frame feels alive when the user is still, not so much that it reads
 * as a gimmick.
 */
export function CameraRig() {
  const { camera, size } = useThree();
  const target = useRef(new Vector3());
  const desired = useRef(new Vector3());
  const pointer = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const p = dampProgress(delta);
    const shot = sampleCamera(p);

    // Portrait viewports see a narrower horizontal slice at the same FOV, so
    // ease the camera back to preserve the intended composition.
    const aspect = size.width / Math.max(size.height, 1);
    const pullback = aspect < 1 ? 1.34 : aspect < 1.4 ? 1.14 : 1;

    desired.current.set(
      shot.position[0] * pullback,
      shot.position[1] * pullback,
      shot.position[2] * pullback,
    );

    if (!progress.reduced && !progress.compact) {
      pointer.current.x += (state.pointer.x - pointer.current.x) * 0.05;
      pointer.current.y += (state.pointer.y - pointer.current.y) * 0.05;
      desired.current.x += pointer.current.x * 0.22;
      desired.current.y += pointer.current.y * 0.14;
    }

    camera.position.copy(desired.current);

    target.current.set(shot.target[0], shot.target[1], shot.target[2]);
    camera.lookAt(target.current);

    const cam = camera as PerspectiveCamera;
    const fov = shot.fov * (aspect < 1 ? 1.12 : 1);
    if (Math.abs(cam.fov - fov) > 0.01) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
  });

  return null;
}
