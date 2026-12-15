# TimberGrid Studio

![TimberGrid elevation sheet showing the rhythm of roof, braces and infill](docs/visuals/elevation-sheet.svg)

[Open the editor](https://brajesh31-dev.github.io/timbergrid-studio/) · [Documentation hub](docs/README.md) · [Source](https://github.com/brajesh31-dev/timbergrid-studio) · [Report an issue](https://github.com/brajesh31-dev/timbergrid-studio/issues)

**Draft a half-timber facade, work through variations, and take the drawing with you.** TimberGrid Studio is an English-language, browser-native Canvas editor by [Brajesh Kumar](https://github.com/brajesh31-dev). Use it to compare bracing, roof silhouettes, openings, masonry, and paint before developing a concept further. No account is required. Use JSON to continue editing and PNG to share a finished view.

![The editor with a timber-frame house and its design controls](public/screenshot.jpg)

| Try it | What to look for |
| --- | --- |
| [Full studio](https://brajesh31-dev.github.io/timbergrid-studio/) | Compose a facade, inspect the details, and save editable JSON or a PNG. |
| [Basic framing demo](https://brajesh31-dev.github.io/timbergrid-studio/Demo-1.html) | Explore the frame and silhouette in a smaller example. |
| [Advanced demo](https://brajesh31-dev.github.io/timbergrid-studio/Demo-2.html) | See a separate, more detailed composition with its own controls. |

[![Verify TimberGrid](https://github.com/brajesh31-dev/timbergrid-studio/actions/workflows/ci.yml/badge.svg)](https://github.com/brajesh31-dev/timbergrid-studio/actions/workflows/ci.yml)
[![Deploy TimberGrid Studio](https://github.com/brajesh31-dev/timbergrid-studio/actions/workflows/pages.yml/badge.svg)](https://github.com/brajesh31-dev/timbergrid-studio/actions/workflows/pages.yml)

## Contents

- [What you can design](#what-you-can-design)
- [Make your first facade](#make-your-first-facade)
- [Export, import, and compare versions](#export-import-and-compare-versions)
- [Demos and reference studies](#demos-and-reference-studies)
- [Run and test locally](#run-and-test-locally)
- [Repository guide](#repository-guide)
- [Documentation](#documentation)
- [License and limitations](#license-and-limitations)

## What you can design

| Area | What it changes |
| --- | --- |
| Frame | Adjust storeys, subdivisions, timber thickness and irregularity. |
| Storeys | Choose a separate material, framing style, jetty projection and ornament for each level. |
| Foundation | Change the plinth, corner treatments and door placement. |
| Windows | Shape, density, glass, muntins and shutters can be adjusted independently. |
| Roofline | Compose gables, side dormers, cross-gables and towers instead of treating the roof as a preset image. |
| Finishes | Compare timber presets and choose distinct plaster, stone, gable, tower and roof colors. |
| Inspection | Pan and zoom without changing the facade’s dimensions. Use the camera sliders as an alternative to pointer gestures. |
| Handoff | Export editable JSON or a high-resolution PNG. |

## Make your first facade

1. Start with the opening facade and save its JSON if you want a baseline.
2. Set the storey and infill bay counts. Adjust the silhouette first; that makes it easier to judge ornamental detail later.
3. Give the ground floor and upper storeys contrasting materials. Compare one brace pattern at a time so its effect is visible rather than drowned out by multiple changes.
4. Adjust windows and the entrance. A low-density window setting makes uninterrupted panels legible; increase density after you have the main rhythm.
5. Set a roof profile with **Gable**, then try a single dormer or turret. Pair more complex roof shapes with a simpler frame to keep the drawing easy to read.
6. Use the camera sliders or pan the canvas for details. **Reset camera** restores the default view without undoing your design.
7. Export both files if the draft is important: JSON for editing and PNG for viewing.

## Export, import, and compare versions

- **Export** downloads JSON. It records the current controls, floor and gable entries, finishes, and camera values. Keep a copy before navigating away or loading another file.
- **Import** applies a compatible JSON document to the current editor. It does not open a separate project or preserve an undo stack.
- **Save image** renders a PNG separately from the editable project state. Use it for a presentation or side-by-side comparison; it cannot be imported to restore sliders.
- Use descriptive names for your local copies, such as `market-west-frame-v03.json` and `market-west-frame-v03.png`. The app uses dated filenames, so saving several versions on the same day can produce similar names.
- Old JSON can use option IDs the current editor no longer offers. Open it, inspect the affected finish or detail, and save a new copy. Do not replace the only original.
- Keep project files private when necessary. The editor reads files in the browser, but a PNG or JSON you send to someone else is no longer private by default.

Read the [file format and compatibility guide](docs/project-format.md) for more on the version marker, value types and older projects.

## Demos and reference studies

- [Basic demo](https://brajesh31-dev.github.io/timbergrid-studio/Demo-1.html): a smaller example for understanding basic framing.
- [Advanced demo](https://brajesh31-dev.github.io/timbergrid-studio/Demo-2.html): a separate example with a more involved set of details.
- [First](reference-to-ai-1.jpg) and [second](reference-to-ai-3.jpg) comparisons: examples of sending a sketch to an external image generator. TimberGrid does not provide or require that external service. Its policies apply if you use it yourself.

The demos have separate controls. Use the full editor to test its current JSON format and export workflow.

## Run and test locally

Use Node.js 22.12 or newer with npm. Use the URL printed by Vite with the `/timbergrid-studio/` prefix.

```sh
npm ci
npm run dev
```

To verify the production version:

```sh
npm test
npm run build
npx playwright install --with-deps --only-shell chromium
npm run smoke
```

The production build type-checks the code and compiles three HTML entry points. Playwright starts a preview at port 4187, tests the compiled editor and demos, and closes its server at the end. Browser dependencies may already be present on a development machine; in that case omit `--with-deps`. `npm run preview` is intended for local verification, not as a public hosting server.

The [Pages workflow](.github/workflows/pages.yml) tests and deploys the build after pushes to `main`. The [pull-request workflow](.github/workflows/ci.yml) also checks dependencies, the browser, and whether committed build output matches source without deploying it. The Playwright jobs use Ubuntu 24.04 so the pinned browser and its libraries are available even if the default runner moves to a newer Ubuntu image. Pages needs **GitHub Actions** selected as its source. Use a static web server and the same base prefix for self-hosting, or rebuild with a configuration that matches the destination.

## Repository guide

| Path | Responsibility |
| --- | --- |
| `index.html` | Main editor controls and shell. |
| `Demo-1.html`, `Demo-2.html` | Standalone examples, each with its own logic. |
| `src/main.ts` | Styles and browser entry point. |
| `src/app/legacy-runtime.ts` | DOM controls, geometry, Canvas rendering, camera and export. |
| `src/model/` | State normalization and named options for materials and forms. |
| `src/ui/info-modal.ts` | Project information dialog and focus management. |
| `src/styles/` | Editor and demo styling. |
| `tests/` | Model, language and end-to-end regression tests. |
| `public/`, `dist/` | Public assets and generated deployable output. |

## Documentation

| Topic | Guide |
| --- | --- |
| Start a draft and compare alternatives | [Documentation hub](docs/README.md) · [Design workflow](docs/design-workflow.md) |
| Understand the draw pipeline and safe data exchange | [Architecture and flowcharts](docs/architecture.md) · [Project format](docs/project-format.md) |
| Use the editor and resolve common problems | [Accessibility](docs/accessibility.md) · [Troubleshooting](docs/troubleshooting.md) |
| Verify builds and publish Pages | [Testing](docs/testing.md) · [Deployment](docs/deployment.md) · [Changelog](CHANGELOG.md) |
| Maintain the project and handle files responsibly | [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Security](SECURITY.md) · [Privacy](docs/privacy.md) |
| Review scope, licensing and history | [Roadmap](ROADMAP.md) · [Licensing and attribution](docs/licensing-attribution.md) · [Reference checklist](docs/project-checklist.md) · [v0.7 refactor handoff](docs/handoff-v0.7-refactor.md) |

## License and limitations

The software is available under the [MIT license](LICENSE). Keep the relevant copyright and permission notices when redistributing it. See the [attribution guide](docs/licensing-attribution.md) for generated sketches and the distinction between software and outside assets.

TimberGrid makes visual studies, not structural calculations or construction drawings. Its editor units, proportions and permitted values do not constitute load checks, material specifications, or building-code approval.
