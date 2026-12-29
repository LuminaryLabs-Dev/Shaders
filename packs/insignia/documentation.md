# Insignia and Markings

Decals and Markings / Insignia and Markings · 0.1.15

258 shaders in 3 families. 0 legacy entries are preserved for compatibility.

- Faction seals — 253 shaders, starting with #3755
- Printed marks — 4 shaders, starting with #281
- Crests and badges — 1 shaders, starting with #800

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs insignia ./insignia 0.1.15

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
