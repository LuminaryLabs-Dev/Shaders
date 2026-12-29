# Orbital Bodies

Space / Orbital Bodies · 0.1.17

1815 shaders in 5 families. 0 legacy entries are preserved for compatibility.

- Orbital systems — 1552 shaders, starting with #64
- Eclipses — 258 shaders, starting with #137
- Lunar surfaces — 3 shaders, starting with #69
- Planets — 1 shaders, starting with #261
- Gravity wells — 1 shaders, starting with #32

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs orbital-bodies ./orbital-bodies 0.1.17

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
