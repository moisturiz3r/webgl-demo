# ISG Labs WebGL Demo

https://moisturiz3r.github.io/webgl-demo/

100% AI slop browser-based 3D demo built with Three.js. `index.html` is the single page shell; styles and application code are organized in separate files under `styles.css` and `js/`.

## Demos

- **01 — Summer road:** a winding road through forest, fields, flowers, clouds, and roadside fog.
- **02 — Christmas road:** a snowy road with spruces, ornaments, stars, snowmen, presents, candy canes, and snowfall.
- **03 — Hamster room:** a decorated holiday room with a running hamster, snowy scenery and falling snow outside its windows, speed-based expressions, blinking, and sweat animation.

## Controls and settings

Choose a demo with the shared `/app` route and a query parameter: `/app?demo=01` for Summer Road, `/app?demo=02` for Christmas Road, and `/app?demo=03` for Hamster Room. Other URL settings such as `lighting`, `detail`, `speed`, `fov`, `fps`, and `lang` are preserved when switching demos. Open the settings menu to adjust:

- Animation speed: 1×, 2×, or 4×.
- Camera field of view: 30°, 45°, 60°, or 90°.
- Lighting quality.
- Graphics detail.
- Target frame rate: 15, 30, or 60 FPS.

The 3D view supports camera panning; zoom is disabled.

Edit `default_settings.cfg` to change the shared defaults used when a URL does not specify a value. It supports `demo` (`01`, `02`, or `03`), `lighting` (`low`, `medium`, or `high`), `detail` (`low`, `medium`, `high`, or `insane`), `speed` (`1`, `2`, or `4`), `fov` (`30`, `45`, `60`, or `90`), `fps` (`15`, `30`, or `60`), and `language` (a registered three-letter language URL code such as `eng` or `fin`). URL parameters override these defaults; a saved language preference overrides the configured language unless `lang` is specified in the URL. The file is validated at startup, and invalid or missing settings are reported in the browser console.

## Translations

The interface starts in the language configured in `default_settings.cfg`, unless a saved language preference or `lang` URL parameter applies. Change it with the language button above the settings button. Use `?lang=fin` for Finnish and `?lang=eng` for English; the URL setting takes precedence over saved preferences. On initial load, the active language is automatically added to the URL if no matching `lang` parameter is present. Translation files use UTF-8 JSON syntax with the `.lang` extension; `translations/languages.json` registers each locale, URL code, display name, and filename.

To add a language, copy an existing translation file and translate every key in its `strings` object. Set its top-level `languageButton` fields (`text`, `textColor`, `outlineColor`, and `buttonColor`) in the `.lang` file. `text` must contain exactly three characters, and the code limits its rendered text to three characters. Use six-digit hex colors such as `#0065bd`. Then add the locale, URL code, display name, and filename to `languages.json`. Keep placeholders such as `{actual}` and `{target}` unchanged. The loader validates the button settings and checks translation keys and placeholders before applying a file.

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

## Syncing changes

The `scripts/sync_and_push.sh` helper copies this directory into `git/`, commits the changes, and pushes to `origin main`. Before running it, put a concise commit summary on the first nonblank line of `scripts/copilot_history.md` (maximum 72 characters). The helper clears that history file only after a successful push. Running it performs a commit and push.
