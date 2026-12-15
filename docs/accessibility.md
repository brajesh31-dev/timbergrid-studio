# Accessibility

The main editor is a visual drafting tool. The Canvas is an image of the current elevation, not a document that exposes each timber and opening as a screen-reader object. For nonvisual review, export JSON and inspect its control values or describe the intended changes in text.

## Operating the editor

- Use **Tab** to move among the main toolbar, color fields, sliders, selectors, buttons and file picker. Shift+Tab moves backwards.
- Native range inputs support arrow keys and common browser range shortcuts. Options in native selects can be changed without a pointing device.
- Use the camera zoom and pan sliders, or **Reset camera**, instead of drawing gestures if they are hard to perform.
- The Import picker remains a native control. Its visible label receives a focus outline when the underlying file input is focused.
- The editor reduces toolbar and information dialog transitions when your system requests reduced motion.
- On smaller screens the controls and Canvas may be stacked; scroll to inspect the elevation. The controls need not fit next to the diagram.

## Limits and review checklist

Storey reordering and the split-pane resizer are pointer-first. Do not claim keyboard parity for these gestures. The camera sliders and reset button provide alternatives to panning the view, not to storey reordering. Some dynamically generated controls may have better visible than programmatic labels; report confusing controls with their current section.

For a change, navigate end-to-end with just a keyboard, check control focus and the modal’s return focus, test 390 px touch layout, enable reduced motion, and verify reasonable color contrast. A Chromium smoke run does not establish conformance with WCAG or replace manual testing using assistive technologies.
