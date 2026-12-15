# Architecture and rendering

TimberGrid is a static web app with no server-side project storage. The editor and the two demos are separate Vite entry points. The main editor uses TypeScript modules and a Canvas 2D renderer; the demos have their own HTML and inline scripting and do not use the editor as a library.

## Boundaries

| Area | Owns | Does not own |
| --- | --- | --- |
| Entry point | CSS and boot order | Design geometry |
| Editor runtime | Control bindings, dynamic floor/gable cards, layout and draw logic, import/export | Network persistence |
| State model | JSON compatibility, camera defaults, shape and numeric checks | Canvas or DOM mutation |
| Render options | Supported option IDs, labels and selectable defaults | User project storage |
| Information modal | Opening, closing and keyboard focus | Rendering |
| Pages workflow | Dependency install, tests, build, preview smoke and deployment | Source checkout updates |

```mermaid
flowchart LR
    UI[Native controls and dynamic cards] --> Read[Read current values]
    Read --> Model[Build facade geometry]
    Model --> Paint[Canvas painting and materials]
    Camera[Pan and zoom] --> Paint
    File[Chosen JSON file] --> Normalize[Parse and normalize]
    Normalize --> UI
    Read --> JSON[Download editor state as JSON]
    Model --> PNG[Redraw at export scale and download PNG]
```

The runtime still contains the behavior-preserving renderer from the previous editor. Keeping the draw sequence together reduces accidental changes to established compositions. When moving functions out, extract one calculation at a time and retain the visible layer order: foundation and openings should not accidentally be painted over by a newly moved trim pass.

## Resize and state

The runtime attaches a resize listener and observer when the editor boots. Loading a JSON file updates the current controls, rebuilds floor and gable cards, then refreshes geometry and the canvas. Repeated imports should not register new resize observers. Camera zoom and pan affect inspection; the PNG path uses its own export framing.

## Build and deploy

```mermaid
flowchart LR
    Src[Editor, demos and public assets] --> Check[Type check and unit tests]
    Check --> Build[Vite compiles dist]
    Build --> Smoke[Chromium tested against preview]
    Smoke --> Artifact[Pages artifact]
    Artifact --> Host[GitHub Pages]
```

The Vite base path is a deploy contract. The Pages site and preview both serve the application below `/timbergrid-studio/`. If you host it under a different prefix, rebuild and check all three entry points, their asset URLs, and direct reloads.

## Verification boundaries

A unit test can prove compatibility rules or accepted options. It cannot prove a browser can render a canvas or download a file. Browser smoke is responsible for those behaviors. Neither check guarantees visual parity across every Canvas renderer; record the browser and device when giving visual QA evidence.
