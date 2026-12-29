# Blooms and Wetlands

Vegetation / Blooms and Wetlands · 0.1.17

1414 shaders in 4 families. 9 legacy entries are preserved for compatibility.

- Blossoms — 333 shaders, starting with #91
- Wetland reeds — 1024 shaders, starting with #2706
- Mycelium — 13 shaders, starting with #48
- Seeds and pollen — 44 shaders, starting with #42

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs garden ./garden 0.1.17

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
