# AI Contributor Notes

## Project shape

- `index.html` is the single-page shell. Shared styles are in `styles.css`; `js/main.js` coordinates the UI, settings, scene switching, and animation.
- Shared Three.js generation helpers live in `js/shared/`. Each demo's scene construction lives in its own module under `js/scenes/`.
- An import map loads Three.js r180 and `OrbitControls` from jsDelivr. There is no build step or package manifest in this directory.
- The scenes are `road` (Demo 1, summer), `christmas` (Demo 2), and `hamster` (Demo 3). Scene switching and group visibility are handled by `setScene`.
- To run locally, serve this directory over HTTP; see `README.md`.

## Shared systems

- Road geometry and scene positioning are shared by the two outdoor demos in `js/shared/road-world.js`. Reuse its road-point and stream helpers instead of creating parallel road calculations.
- `forestTreePosition` is provided by the shared road world. `createSpruceFoliageGenerator` in `js/shared/spruce-foliage.js` is shared by the summer and Christmas scene modules.
- Keep outdoor helpers such as roadside fences, fog, and loop-ahead copies shared where both outdoor demos use them; changes can affect both demos.
- Random placement should use the existing seeded random helpers when deterministic scene generation is needed.
- Demo 3's room, hamster, and room tree are assembled directly from Three.js geometry. Room presents use their own obstacle- and overlap-aware placement logic.
- Keep generation logic modular: use named helpers for reusable generators and group one-off generation loops in their scene module under concise comments that state what they build. Do not duplicate shared generators.

## Editing and validation

- Make focused changes and follow the existing ES-module boundaries. Check shared helper call sites before changing behavior.
- There is no configured test or build command in this directory. JavaScript module syntax can be checked with:

  ```sh
  bash scripts/javascript_module_test.sh
  ```

- Update `GENERATION_MODULES.md` when generation modules are added, removed, substantially changed, or used by different demos.
- When adding generation logic, put reusable systems in `js/shared/` and scene-specific systems in `js/scenes/`. Document each module and its demo usage both beside the code and in `GENERATION_MODULES.md`.
- Do not perform browser-based visual checks unless the user asks; the user prefers to inspect the visuals directly.
- If a future code change may make `README.md` outdated, ask the user before changing it. Update it only after they give permission.
