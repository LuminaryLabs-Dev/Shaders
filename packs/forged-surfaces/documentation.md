# Forged Surfaces

Materials / Forged Surfaces · 0.1.12

2421 shaders in 8 families. 8 legacy entries are preserved for compatibility.

- Armor plate — 469 shaders, starting with #1007
- Machined metals — 862 shaders, starting with #6
- Vehicle plating — 259 shaders, starting with #3790
- Grips and fittings — 252 shaders, starting with #3784
- Equipment housings — 542 shaders, starting with #2770
- Worked metal — 27 shaders, starting with #82
- Weathered metal — 4 shaders, starting with #9
- Polished alloys — 6 shaders, starting with #4

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs forged-surfaces ./forged-surfaces 0.1.12

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
