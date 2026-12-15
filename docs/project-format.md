# Project file format

Use **Export** to save an editable JSON document. The file is a snapshot of the main editor, not of the two demo pages. Editing a PNG does not change this snapshot.

| Field group | Examples | Meaning |
| --- | --- | --- |
| Format version | `version` | Application version marker written by the exporter. |
| Frame | `rows`, `cols`, `thick`, `warp` | Overall facade controls. Values copied from form controls are often strings. |
| Foundation | `plinth`, `plinthStyle`, `doorType`, `doorPos` | Ground treatment and entrance. |
| Roof and openings | `hasGable`, `gableCount`, `dormShape`, `winStyle` | Roof, window and dormer options. |
| Palette | `timberPreset`, `timberColor`, `plasterColor`, `gableColor` | Selected preset and custom paints. Older exports may omit the custom timber color. |
| View | `cam.zoom`, `cam.panX`, `cam.panY` | Inspection camera; separate from geometry. |
| Storey and gable | `floors[]`, `gables[]` | Ordered entries for dynamic cards. Entries are objects; floor indices start at the ground storey. |

Booleans represent checkboxes. Text option values are internal IDs, not the displayed English labels. A typical value is `stone_straight`, not the material label from the editor. Use an export from the current editor as a template before generating files yourself.

## Import behavior

A file larger than 256 KB is rejected before reading. The root must be an object. If present, `floors` and `gables` must contain objects and cannot exceed the maximum offered by their controls. Unrecognized values for modeled option lists, malformed nested numeric values and missing optional fields can fall back to supported defaults. This is compatibility handling, not a promise that all unknown historical fields survive round-tripping.

1. Keep the original file.
2. Import its copy into the current editor.
3. Check storey order, roof profile, color, openings and camera against an earlier screenshot if available.
4. Export a new JSON file. Reopen that file and verify the intended state before discarding anything.

Use [Troubleshooting](troubleshooting.md) if a file is rejected or opens with a different style. Do not open unknown configuration attachments in production browser profiles unless you trust their source.
