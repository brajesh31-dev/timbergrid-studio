# Testing TimberGrid

| Run | Use it for | What it does not prove |
| --- | --- | --- |
| `npm test` | State normalization, accepted option values, defaults and model regressions | Browser interaction or Canvas export |
| `npm run build` | TypeScript checking and the three Vite HTML entry points | Successful service at the production base path |
| `npm run smoke` | Real Chromium interaction against compiled output, including desktop and touch-sized views | Browser-wide conformance or real-device diversity |
| `node scripts/check-docs.mjs` | Existing local files, Markdown headings and illustrations | Availability of external links |
| `npm audit` | npm advisory results for this dependency lock | Native GitHub security alerts or third-party app approvals |

Record Node and Playwright versions, OS, URL and test scope. For import, prove that a rejected file leaves the current composition intact and a good file restores custom finishes and camera. For PNG, open the actual export, verify that it contains painted pixels and confirm that the editor's camera remains unchanged. Test both demos without asserting they share the main editor runtime.

The locked browser is installed on Ubuntu 24.04 for the CI workflows; use the same toolchain for reproducibility when possible. A narrow emulated viewport supplements, not replaces, real-device and keyboard checks. See [Accessibility](accessibility.md) and [Deployment](deployment.md).
