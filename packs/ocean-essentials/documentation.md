# Ocean Essentials

Water / Ocean Essentials · 0.1.0

620 shaders in 8 families. 8 legacy entries are preserved for compatibility.

- Open water — 123 shaders, starting with #37
- Breakers — 92 shaders, starting with #2763
- Sandbars — 94 shaders, starting with #2733
- Reefs — 151 shaders, starting with #25
- Tides — 20 shaders, starting with #62
- Flowing rivers — 14 shaders, starting with #78
- Ripples — 4 shaders, starting with #197
- Sea ice — 122 shaders, starting with #2204

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs ocean-essentials ./ocean-essentials 0.1.0

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
