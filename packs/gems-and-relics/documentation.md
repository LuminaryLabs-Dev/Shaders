# Gems and Relics

Materials / Gems and Relics · 0.1.14

1303 shaders in 8 families. 8 legacy entries are preserved for compatibility.

- Mineral specimens — 224 shaders, starting with #2210
- Cut gems — 199 shaders, starting with #8
- Jewelry settings — 250 shaders, starting with #3761
- Treasure and shards — 413 shaders, starting with #1020
- Glass collectibles — 155 shaders, starting with #3783
- Display objects — 41 shaders, starting with #1050
- Crystal growth — 12 shaders, starting with #33
- Pearlescent finishes — 9 shaders, starting with #119

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs gems-and-relics ./gems-and-relics 0.1.14

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
