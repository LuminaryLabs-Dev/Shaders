# Breakage and Blasts

Destruction / Breakage and Blasts · 0.1.10

440 shaders in 3 families. 1 legacy entries are preserved for compatibility.

- Shattered debris — 174 shaders, starting with #2715
- Blast waves — 265 shaders, starting with #2224
- Fractures — 1 shaders, starting with #132

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs breakage ./breakage 0.1.10

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
