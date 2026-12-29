# Light Effects

Lighting / Light Effects · 0.1.10

510 shaders in 5 families. 8 legacy entries are preserved for compatibility.

- Wall fixtures — 208 shaders, starting with #3731
- Caustic light — 4 shaders, starting with #5
- Shafts and shadows — 9 shaders, starting with #86
- Lanterns — 273 shaders, starting with #73
- Luminous fields — 16 shaders, starting with #83

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs light-effects ./light-effects 0.1.10

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
