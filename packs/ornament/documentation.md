# Ornamental Patterns

Stylization / Ornamental Patterns · 0.1.0

28 shaders in 4 families. 3 legacy entries are preserved for compatibility.

- Rosettes — 8 shaders, starting with #68
- Arabesques — 2 shaders, starting with #853
- Braiding — 5 shaders, starting with #112
- Geometric motifs — 13 shaders, starting with #71

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs ornament ./ornament 0.1.0

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
