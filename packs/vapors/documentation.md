# Gas and Vapor

Atmosphere / Gas and Vapor · 0.1.14

296 shaders in 2 families. 1 legacy entries are preserved for compatibility.

- Toxic clouds — 288 shaders, starting with #3766
- Vapor columns — 8 shaders, starting with #224

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs vapors ./vapors 0.1.14

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
