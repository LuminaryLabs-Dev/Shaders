# Mathematical Forms

Procedural Geometry / Mathematical Forms · 0.1.0

119 shaders in 6 families. 7 legacy entries are preserved for compatibility.

- Fractals — 33 shaders, starting with #12
- Gyroids — 4 shaders, starting with #11
- Tessellation — 9 shaders, starting with #59
- Parametric curves — 29 shaders, starting with #81
- Geometric solids — 38 shaders, starting with #108
- Cellular forms — 6 shaders, starting with #14

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs math-forms ./math-forms 0.1.0

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
