# Contributing to TimberGrid Studio

Start with the [architecture](docs/architecture.md) and open the main editor. The two demos are independent; a fix in the main editor will not necessarily change either demo. Changes are easier to review when they preserve the established composition and show the exact user workflow they improve.

## Set up your checkout

Use Node.js 22.12 or newer. From the repository root, run `npm ci` followed by `npm run dev`. Use the printed project URL with the `/timbergrid-studio/` prefix. Do not open the source HTML as a file: the main editor needs Vite to load TypeScript and styles.

To make a change you can verify:

1. Reproduce the issue with the current code and save the steps. If it depends on a design file, use a small sample without private details.
2. Change the smallest relevant source file, rather than editing a generated file in `dist/`.
3. Add a model test for format behavior and a browser test for visible workflows such as keyboard focus, camera changes, or downloads.
4. Run `npm test` and `npm run build`. Install Playwright Chromium with `npx playwright install --only-shell chromium` and run `npm run smoke`. On Linux, additional system dependencies may be needed by Playwright.
5. Check the affected workflow at desktop and at 390 px. Complex geometry changes need an old/new PNG captured from the same input file.
6. Review the generated production files. If checked-in build output is updated, regenerate all changed output from the final source and do not edit generated files by hand.
7. Keep commits to one meaningful file each when practical. Do not add empty commits, generated screenshots from the browser report, or user-specific configuration.

## Review expectations

- Do not change option IDs just to rename a visible label; existing JSON files use those IDs.
- Prefer native controls and always label new UI. If a feature requires dragging, provide a keyboard-operable equivalent before calling it accessible.
- Architectural diagrams show the flow today. Update them when drawing ownership or export handling changes, not when renaming private functions.
- Any new runtime URL, dependency, file format or permission needs a specific reason. Keep image rendering and document handling on-device unless a change explicitly introduces a reviewed network boundary.
- Keep structural claims out of the editor. This is a visual sketching tool.
- Credit third-party material where its license requires it. Do not add reference imagery to tests or docs unless redistribution is allowed.

## Reporting and releases

Use the repository’s issue form for non-sensitive bugs and list the expected versus actual result, exact editor or demo URL, and browser/device. Contact locations for security matters are in [Security](SECURITY.md). For a release, verify the candidate’s build and browser tests on its exact commit, then verify the actual deployed URLs and scan results. An older successful deployment is not proof that the current candidate passed.
