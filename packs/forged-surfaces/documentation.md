# Forged Surfaces

Materials / Forged Surfaces · 0.1.16

4023 shaders in 8 families. 8 legacy entries are preserved for compatibility.

- Armor plate — 601 shaders, starting with #1007
- Machined metals — 1525 shaders, starting with #6
- Vehicle plating — 408 shaders, starting with #3790
- Grips and fittings — 398 shaders, starting with #3784
- Equipment housings — 1054 shaders, starting with #2770
- Worked metal — 27 shaders, starting with #82
- Weathered metal — 4 shaders, starting with #9
- Polished alloys — 6 shaders, starting with #4

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs forged-surfaces ./forged-surfaces 0.1.16

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
