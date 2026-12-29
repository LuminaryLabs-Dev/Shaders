# Weather and Seasons

Environmental Effects / Weather and Seasons · 0.1.0

34 shaders in 4 families. 3 legacy entries are preserved for compatibility.

- Weather curtains — 19 shaders, starting with #1011
- Rain — 11 shaders, starting with #58
- Wind — 3 shaders, starting with #359
- Seasonal change — 1 shaders, starting with #45

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs weather ./weather 0.1.0

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
