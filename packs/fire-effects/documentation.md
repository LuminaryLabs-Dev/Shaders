# Fire and Smoke

Fire and Smoke / Fire and Smoke · 0.1.15

630 shaders in 5 families. 1 legacy entries are preserved for compatibility.

- Campfires — 310 shaders, starting with #3772
- Exhaust plumes — 311 shaders, starting with #3719
- Flames — 6 shaders, starting with #24
- Smoke — 2 shaders, starting with #320
- Molten flows — 1 shaders, starting with #229

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs fire-effects ./fire-effects 0.1.15

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
