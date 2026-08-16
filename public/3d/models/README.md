# hero.glb

Drop a GLB here as `hero.glb` and the scene loads it automatically — no code
change. Until then `Model.tsx` renders a procedural stand-in so the scene is
always live.

Additional scenes (`scene-01.glb`, `scene-02.glb`, …) can be registered in
`src/3d/models.ts`; the sequence system reads from that manifest.

Optimise before committing:

    npx gltf-transform optimize in.glb hero.glb --texture-compress webp

Named meshes are addressable individually — see `PART_ANIMATIONS` in
`src/3d/Model.tsx`. Keep meaningful node names in the export so parts can
scatter and reassemble independently.
