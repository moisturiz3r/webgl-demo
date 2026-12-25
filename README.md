# ISG Labs WebGL Demo

https://moisturiz3r.github.io/webgl-demo/

100% AI slop browser-based 3D demo built with Three.js. `index.html` is the single page shell; styles and application code are organized in separate files under `styles.css` and `js/`.

## Demos

- **01 — Summer road:** a winding road through forest, fields, flowers, clouds, and roadside fog.
- **02 — Christmas road:** a snowy road with spruces, ornaments, stars, snowmen, presents, candy canes, and snowfall.
- **03 — Hamster room:** a decorated holiday room with a running hamster, speed-based expressions, blinking, and sweat animation.

## Controls and settings

Choose a demo with the shared `/app` route and a query parameter: `/app?demo=01` for Summer Road, `/app?demo=02` for Christmas Road, and `/app?demo=03` for Hamster Room. Other URL settings such as `lighting`, `detail`, `speed`, and `lang` are preserved when switching demos. Open the settings menu to adjust:

- Animation speed: 1×, 2×, or 4×.
- Lighting quality.
- Graphics detail.
- Target frame rate: 15, 30, or 60 FPS.

The 3D view supports camera panning; zoom is disabled.

## Translations

The interface defaults to English and can be changed with the language button above the settings button. Use `?lang=fin` for Finnish and `?lang=eng` for English; the URL setting takes precedence over the saved language preference. On initial load, the active language is automatically added to the URL if no matching `lang` parameter is present. Translation files use UTF-8 JSON syntax with the `.lang` extension; `translations/languages.json` registers each language, URL code, and button abbreviation.

To add a language, copy an existing translation file, translate every key in its `strings` object, then add its locale, display name, button abbreviation, and filename to `languages.json`. Keep placeholders such as `{actual}` and `{target}` unchanged. The language menu checks that all required keys and placeholders are present before applying a file.

## Generation layout

Procedural content is organized into shared helpers and one module per demo. Keep shared generators defined once, and label each generation section with its purpose and the demos that use it. See `GENERATION_MODULES.md` for the current inventory.

## Running locally

The page uses JavaScript modules and an import map, so serve this directory over HTTP rather than opening `index.html` directly. From this directory, run:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000/> in a WebGL-capable browser. The page loads Three.js r180 and its OrbitControls addon from jsDelivr, and fonts from Google Fonts, so an internet connection is needed.

Run the JavaScript module syntax checks with:

```sh
bash scripts/javascript_module_test.sh
```
