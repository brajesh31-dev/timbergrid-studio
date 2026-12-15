# TimberGrid Studio

[Open the editor](https://brajesh31-dev.github.io/timbergrid-studio/) · [Source](https://github.com/brajesh31-dev/timbergrid-studio) · [Report an issue](https://github.com/brajesh31-dev/timbergrid-studio/issues)

TimberGrid Studio is an English-language canvas editor for timber-frame facades by [Brajesh Kumar](https://github.com/brajesh31-dev).

![The editor with a timber-frame house and its design controls](public/screenshot.jpg)

## Design a facade

1. Set the number of storeys and infill bays. Drag storeys to rearrange them.
2. Choose bracing, materials, windows and doors. Adjust the roof pitch, dormers and towers.
3. Drag the canvas to pan and use the wheel to zoom. Reset restores the camera.
4. Choose **Export** to save editable JSON before reloading or randomising. **Import** opens a saved design. **Save image** creates a PNG.

The sketches illustrate proportions and decoration. They do not establish structural safety or replace construction drawings.

## Examples

Try the [basic demo](https://brajesh31-dev.github.io/timbergrid-studio/Demo-1.html) or the [advanced demo](https://brajesh31-dev.github.io/timbergrid-studio/Demo-2.html). The [first comparison](reference-to-ai-1.jpg) and [second comparison](reference-to-ai-3.jpg) show how a sketch can guide an external image generator.

## Development

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Open the printed URL under `/timbergrid-studio/`. For a production check, run the following commands in order.

```sh
npm run build
npm test
npx playwright install chromium
npm run smoke
```

Playwright starts Vite preview on port 4187. The [Pages workflow](.github/workflows/pages.yml) tests and publishes `dist/` on pushes to `main`. Select GitHub Actions as the Pages source. Rebuild before committing changes to the shipped assets.

## Compatibility and license

The editor uses English configuration keys and option IDs. Earlier files with different keys may fall back to defaults. Check the design after importing and save a separate copy.

[MIT license](LICENSE) · [Attribution guide](docs/licensing-attribution.md) · [Refactor notes](docs/handoff-v0.7-refactor.md)
