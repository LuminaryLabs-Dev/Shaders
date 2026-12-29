# Clocks and Instruments

UI and HUD / Clocks and Instruments · 0.1.12

2138 shaders in 6 families. 0 legacy entries are preserved for compatibility.

- Clock dials — 404 shaders, starting with #140
- Control panels — 553 shaders, starting with #2710
- Navigation instruments — 370 shaders, starting with #3707
- Interface marks — 248 shaders, starting with #1022
- Signal readouts — 10 shaders, starting with #104
- Tracking traces — 553 shaders, starting with #2695

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs instruments ./instruments 0.1.12

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
