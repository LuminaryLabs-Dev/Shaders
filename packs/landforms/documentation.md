# Landforms and Geology

Terrain / Landforms and Geology · 0.1.19

2901 shaders in 8 families. 11 legacy entries are preserved for compatibility.

- Height contours — 605 shaders, starting with #51
- Ravines — 346 shaders, starting with #2246
- Caves — 525 shaders, starting with #556
- Lava rock — 419 shaders, starting with #3718
- Desert formations — 988 shaders, starting with #2812
- Dunes — 4 shaders, starting with #16
- Islands — 2 shaders, starting with #18
- Rock strata — 12 shaders, starting with #133

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs landforms ./landforms 0.1.19

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
