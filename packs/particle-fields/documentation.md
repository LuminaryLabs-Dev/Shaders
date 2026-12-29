# Particle Fields

Particles / Particle Fields · 0.1.12

579 shaders in 4 families. 5 legacy entries are preserved for compatibility.

- Ambient motes — 271 shaders, starting with #3725
- Floating embers — 297 shaders, starting with #365
- Particle streams — 7 shaders, starting with #284
- Dust — 4 shaders, starting with #332

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs particle-fields ./particle-fields 0.1.12

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
