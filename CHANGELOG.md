# Changelog

## Unreleased

- Expanded the design and setup documentation, including architecture, project format, keyboard access, troubleshooting, security and contribution guidance.
- Validate project JSON before applying it and cap import size. Imported files no longer add more Canvas resize observers.
- Record custom timber color and keep the camera controls in sync when reopening a project.
- Make the native project file picker reachable by keyboard and disable nonessential toolbar/dialog transitions in reduced-motion mode.
- Limit the size of unusually large PNG exports and restore the viewport after export attempts.
- Updated the development lockfile and added representative import/export and mobile regression coverage.

## 0.8.0

The editor identifies this source as v0.8.0. Its English interface includes the main facade editor, the two independent demo pages, editable JSON and PNG export. Earlier design and code history is summarized in the [v0.7 refactor handoff](docs/handoff-v0.7-refactor.md).
