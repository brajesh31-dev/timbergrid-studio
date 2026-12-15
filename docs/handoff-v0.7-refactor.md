# TimberGrid Studio v0.7 refactor handoff

The v0.7 refactor separated the HTML, styles, canvas runtime and modal while preserving the rendering sequence. The v0.8 editor now serves English markup at the project root. Both historical demos have their own HTML entry points.

## Code map

- `src/main.ts` starts the editor after the document loads.
- `src/app/legacy-runtime.ts` builds storey and gable controls, draws the canvas and handles import, export and camera input. It still uses `@ts-nocheck` because the renderer assumes specific DOM elements exist.
- `src/model/generator-state.ts` normalises partial designs and camera settings. The English keys for plinths, corners, window bars and decoration must match the runtime. Unknown option IDs may fall back to defaults.
- `src/model/render-options.ts` defines select options. Keep IDs independent of labels. `src/model/timber-vocabulary.ts` defines member and infill kinds.
- `src/ui/info-modal.ts` manages keyboard focus and restores it on close.
- `src/styles/app.css` handles the responsive editor. The demos use local Tailwind styles.

## Regression checks

Run `npm run build`, `npm test` and `npm run smoke` from the repository root. The browser suite checks header geometry, mobile access, modal keyboard navigation, dynamic controls, visible pixels, JSON import and export, and PNG output. It also loads each demo under the Pages base path.

When extracting a drawing routine, compare a saved design before and after the change. Keep the floor and gable state arrays scoped to the runtime and preserve their order when rebuilding controls.
