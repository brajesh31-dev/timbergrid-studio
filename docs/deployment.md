# Deploy and verify TimberGrid Studio

Pages builds the Vite application under `/timbergrid-studio/`. A checkout or a passing preview is not by itself a Pages deployment. Keep the source build and tracked distribution consistent.

1. From a clean Node 22 checkout, run `npm ci`, `npm test` and `npm run build`.
2. Install the lockfile-compatible Chromium release with `npx playwright install --with-deps --only-shell chromium` on an environment that needs those browser libraries, or omit `--with-deps` when they are already present.
3. Run `npm run smoke` and `node scripts/check-docs.mjs`. Compare the build against tracked `dist/`; file removals, additions and renamed hashed assets count, not just changed HTML.
4. On [GitHub Actions](https://github.com/brajesh31-dev/timbergrid-studio/actions) tie Pages results to the candidate commit. Pages settings must use GitHub Actions as the source, not assume the repository-root HTML is production output.
5. Open the [editor](https://brajesh31-dev.github.io/timbergrid-studio/), [Demo 1](https://brajesh31-dev.github.io/timbergrid-studio/Demo-1.html) and [Demo 2](https://brajesh31-dev.github.io/timbergrid-studio/Demo-2.html). Confirm direct loads, controls, and correct asset requests. Compare deployed HTML to that exact build when available.

## Recovery

A blank page on another host may be a base-prefix or asset path error. Check the browser network panel at the expected URL and rebuild with a base appropriate to the new destination before changing runtime code. A Pages artifact with stale hashes needs a reproducible rebuild rather than a manual edit to the generated bundle. If a production change breaks, make a corrective commit or reviewed revert and verify all three URLs again. Do not move published tags or infer registry publication from deployment.
