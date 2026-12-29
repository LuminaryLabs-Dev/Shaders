# Sky and Clouds

Atmosphere / Sky and Clouds · 0.1.14

1841 shaders in 5 families. 4 legacy entries are preserved for compatibility.

- Sky gradients — 603 shaders, starting with #72
- Auroras — 330 shaders, starting with #2
- Cloud layers — 607 shaders, starting with #125
- Haze and fog — 299 shaders, starting with #431
- Storm fronts — 2 shaders, starting with #22

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs sky-and-clouds ./sky-and-clouds 0.1.14

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
