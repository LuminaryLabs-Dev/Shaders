# Combat Feedback

Gameplay Feedback / Combat Feedback · 0.1.18

1539 shaders in 3 families. 0 legacy entries are preserved for compatibility.

- Impact flashes — 361 shaders, starting with #2221
- Strike arcs — 440 shaders, starting with #1088
- Resource meters — 738 shaders, starting with #3795

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs combat-feedback ./combat-feedback 0.1.18

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
