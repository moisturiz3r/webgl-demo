# Procedural Generation Modules

`index.html` is the page shell. `js/main.js` coordinates UI and animation; shared generation logic and scene construction live in separate modules. Keep code comments descriptive and update this inventory when modules are added, substantially changed, shared, or moved.

## Shared modules

| File | What it does | Demos |
|---|---|---|
| `js/shared/road-world.js` | Builds the winding road, terrain, road-stream meshes, camera path and limits, seeded placement helpers, side fog, and loop-ahead scenery copies. | Demos 1 and 2 |
| `js/shared/spruce-foliage.js` | Provides `createSpruceFoliageGenerator`, which builds centered, tiered spruce foliage; callers provide per-scene colors and decorations. | Demos 1 and 2 |

## Scene modules

| File | What it generates | Demo |
|---|---|---|
| `js/scenes/summer-road.js` | Forest, broadleaf crowns, bushes, grass, flowers, rocks, roadside fences, and clouds. Placement rejects overlapping footprints where appropriate. | 1 — Summer road |
| `js/scenes/christmas-road.js` | Winter road group, roadside snow and snowmen, snowfall, sky stars, decorated spruces, presents, candy canes, fences, and fog. | 2 — Christmas road |
| `js/scenes/hamster-room.js` | Room furnishings and holiday decorations, hamster geometry, obstacle-aware room presents, expressions, blinking, sweat, and running animation. | 3 — Hamster room |

## Important generation details

- Both outdoor scene modules receive the shared road-world interface rather than rebuilding the road or its coordinate calculations.
- The summer module creates the spruce foliage generator using its tier profile and returns it for the Christmas scene to reuse.
- The Christmas tree's detailed star geometry is returned to the main module and reused by the hamster room's tree.
- Hamster sweat uses a randomized droplet pool; at 2× speed the active count varies from 2–5, and at 4× speed it varies from 4–11.

## Keeping this reference current

When adding or moving generation code, keep reusable systems in `js/shared/` and demo-specific construction in `js/scenes/`. Update this file and the corresponding human-readable code comments to reflect the actual modules and call sites.
