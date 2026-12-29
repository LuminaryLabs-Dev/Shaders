# Costume and Cloth

Characters and Creatures / Costume and Cloth · 0.1.19

1631 shaders in 6 families. 5 legacy entries are preserved for compatibility.

- Quilting — 463 shaders, starting with #2685
- Woven patterns — 348 shaders, starting with #52
- Garment edging — 365 shaders, starting with #2192
- Wearable surfaces — 21 shaders, starting with #1030
- Mask grilles — 428 shaders, starting with #3737
- Threadwork — 6 shaders, starting with #122

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs costume ./costume 0.1.19

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
