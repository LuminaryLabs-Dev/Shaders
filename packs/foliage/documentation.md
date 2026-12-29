# Foliage and Canopies

Vegetation / Foliage and Canopies · 0.1.18

4077 shaders in 6 families. 5 legacy entries are preserved for compatibility.

- Leaf clusters — 447 shaders, starting with #245
- Tree crowns — 1046 shaders, starting with #53
- Climbing vines — 1201 shaders, starting with #2691
- Branching stems — 5 shaders, starting with #115
- Thorn thickets — 338 shaders, starting with #2201
- Jungle layers — 1040 shaders, starting with #2785

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs foliage ./foliage 0.1.18

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
