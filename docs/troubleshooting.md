# Troubleshooting

| Symptom | Start here |
| --- | --- |
| Main editor is blank in a local checkout | Run `npm ci` and `npm run dev`; open the printed path under `/timbergrid-studio/`. Opening `index.html` as a local file will not load the TypeScript entry point. |
| No canvas drawing | Reset the camera. Then inspect whether the latest change hid a section or moved it outside the current view. Try a fresh tab after saving the project. |
| JSON import is rejected | Select a genuine TimberGrid JSON export under 256 KB. Check the file for a top-level object and arrays of objects for floor and gable entries. |
| Old JSON imports with a different shape | A removed or renamed option may have fallen back to a current value. Keep the original and check the individual controls before exporting a new copy. |
| PNG is not as large as expected | PNG dimensions depend on the facade’s bounds. Exceptionally large exports are scaled down to limit memory while preserving framing. |
| No download appears | Confirm the browser did not block the download and inspect the normal downloads list. Use JSON to preserve the drawing if Canvas image encoding fails. |
| Cannot load a demo from Pages | Use the exact file name and project prefix. The two demos have their own entry points. |
| Smoke test cannot launch Chromium | Install the browser for the checked-in Playwright version. If the runner image changes, verify its system libraries too. |
| Older deployed site still appears after a commit | Check the most recent Pages run on that commit, not an unrelated successful run. Confirm that its deploy job completed and inspect the live site under its configured prefix. |

For bug reports, include the URL, editor or demo name, browser version, viewport or device, steps and whether you reproduced the issue in a fresh tab. Include an anonymized JSON file only when it is necessary to reproduce the drawing. Report secrets or security issues privately.
