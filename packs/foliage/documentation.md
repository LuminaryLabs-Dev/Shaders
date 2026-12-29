# Foliage and Canopies

Vegetation / Foliage and Canopies · 0.1.17

4039 shaders in 6 families. 5 legacy entries are preserved for compatibility.

- Leaf clusters — 443 shaders, starting with #245
- Tree crowns — 1036 shaders, starting with #53
- Climbing vines — 1191 shaders, starting with #2691
- Branching stems — 5 shaders, starting with #115
- Thorn thickets — 335 shaders, starting with #2201
- Jungle layers — 1029 shaders, starting with #2785

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs foliage ./foliage 0.1.17

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
