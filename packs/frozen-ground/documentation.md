# Frozen Ground

Terrain / Frozen Ground · 0.1.12

584 shaders in 3 families. 4 legacy entries are preserved for compatibility.

- Glacial fields — 260 shaders, starting with #144
- Frosted surfaces — 315 shaders, starting with #19
- Snow and ice — 9 shaders, starting with #103

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs frozen-ground ./frozen-ground 0.1.12

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
