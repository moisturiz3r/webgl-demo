# Procedural Generation Modules

`index.html` is the page shell. `js/main.js` coordinates UI and animation; shared generation logic and scene construction live in separate modules. Keep code comments descriptive and update this inventory when modules are added, substantially changed, shared, or moved.

## Shared modules

| File | What it does | Demos |
|---|---|---|
| `js/shared/road-world.js` | Builds the winding road, terrain, road-stream meshes, camera path and limits, seeded placement helpers, side fog, and loop-ahead scenery copies; supplies road placement data to the smiley sign generator. | Demos 1 and 2 |

## Asset modules

| File | What it generates | Demos |
|---|---|---|
| `js/assets/gift-boxes.js` | Provides `createGiftBoxes`, which builds instanced boxes, lids, ribbons, and bows from scene-specific gift placements. | 2 and 3 |
| `js/assets/smiley-roadsign.js` | Creates roadside smiley signs and their loop-ahead copies using road placement data. | 1 and 2 |
| `js/assets/winter-cane.js` | Builds instanced roadside candy canes with poles, stripes, and hooks. | 2 |
| `js/assets/winter-snowman.js` | Builds instanced roadside snowmen with faces and scarves. | 2 |
| `js/assets/summer-spruce.js` | Provides the generic tiered foliage logic, spruce and pine generators, and standalone tree constructor used by Demo 4. | 1, 2, 3, and 4 |
| `js/assets/summer-trees.js` | Places forest trees and builds shared trunk/crown instances using the spruce and pine foliage modules. | 1 |
| `js/assets/summer-pine.js` | Generates broadleaf crowns and leaf clusters for Demo 1's broadleaf trees. | 1 |
| `js/assets/summer-bushes.js` | Generates and places roadside bushes while avoiding tree and bush footprints. | 1 |
| `js/assets/summer-grass.js` | Generates seeded roadside grass tufts. | 1 |
| `js/assets/summer-flowers.js` | Generates and places four flower variants while avoiding tree, bush, and flower footprints. | 1 |
| `js/assets/summer-rocks.js` | Generates seeded roadside rocks. | 1 |
| `js/assets/summer-clouds.js` | Builds three cloud shapes and generates their seeded instances. | 1 |

## Scene modules

| File | What it generates | Demo |
|---|---|---|
| `js/scenes/summer-road.js` | Assembles Demo 1's forest and roadside assets with its fences, signs, fog, and loop scenery. | 1 — Summer road |
| `js/scenes/christmas-road.js` | Winter road group, roadside snow and snowmen, snowfall, sky stars, decorated spruces, presents, candy canes, fences, and fog. | 2 — Christmas road |
| `js/scenes/hamster-room.js` | Room furnishings and holiday decorations, an exterior spruce forest, a separate pine by the right window, snowy scenery, hamster geometry, obstacle-aware room presents, expressions, blinking, sweat, and running animation. | 3 — Hamster room |
| `js/scenes/asset-testing.js` | Two camera-facing rows of samples generated from Demo 1's asset modules, with each module filename displayed above its asset. | 4 — Testing |

## Important generation details

- Both outdoor scene modules receive the shared road-world interface rather than rebuilding the road or its coordinate calculations.
- Gift placement and collision rules remain scene-specific, while the shared gift-box asset module builds the same gift geometry and colors for Demos 2 and 3.
- Demo 1's spruce and pine foliage, bushes, grass, flowers, rocks, and clouds have separate modules under `js/assets/`; the summer-road scene coordinates their placements and shared footprint checks.
- The summer spruce asset module contains the generic tiered foliage implementation and returns the spruce generator for the Christmas scene to reuse.
- Demo 1's broadleaf-style pine foliage uses `summer-pine.js`; Demo 3's exterior conifer uses `summer-spruce.js`.
- Demo 4 generates standalone samples through Demo 1's asset modules and labels them with their filenames.
- The Christmas tree's detailed star geometry is returned to the main module and reused by the hamster room's tree.
- Hamster sweat uses a randomized droplet pool; at 2× speed the active count varies from 2–5, and at 4× speed it varies from 4–11.

## Keeping this reference current

When adding or moving generation code, keep shared scene systems in `js/shared/`, reusable assets in `js/assets/`, and demo-specific construction in `js/scenes/`. Update this file and the corresponding human-readable code comments to reflect the actual modules and call sites.
