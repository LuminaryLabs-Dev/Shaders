# Architectural Finishes

Materials / Architectural Finishes · 0.1.10

1367 shaders in 10 families. 1 legacy entries are preserved for compatibility.

- Glazed ceramics — 202 shaders, starting with #232
- Tile inlay — 226 shaders, starting with #3708
- Brick courses — 228 shaders, starting with #2704
- Industrial treads — 205 shaders, starting with #3743
- Street paving — 214 shaders, starting with #3712
- Stone seams — 246 shaders, starting with #2786
- Surface relief — 24 shaders, starting with #93
- Porcelain — 6 shaders, starting with #10
- Enamel — 9 shaders, starting with #60
- Masonry — 7 shaders, starting with #7

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs architectural-finishes ./architectural-finishes 0.1.10

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
