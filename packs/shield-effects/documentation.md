# Shields and Barriers

Energy and Magic / Shields and Barriers · 0.1.16

1148 shaders in 2 families. 0 legacy entries are preserved for compatibility.

- Defensive fields — 390 shaders, starting with #2681
- Wards — 758 shaders, starting with #3801

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs shield-effects ./shield-effects 0.1.16

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
