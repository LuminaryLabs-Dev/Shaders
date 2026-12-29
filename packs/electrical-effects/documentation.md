# Electrical Effects

Energy and Magic / Electrical Effects · 0.1.14

533 shaders in 4 families. 0 legacy entries are preserved for compatibility.

- Power cores — 170 shaders, starting with #3789
- Arc discharge — 1 shaders, starting with #88
- Plasma — 348 shaders, starting with #341
- Conductive circuits — 14 shaders, starting with #3

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs electrical-effects ./electrical-effects 0.1.14

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
