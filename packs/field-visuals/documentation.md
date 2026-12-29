# Field Visualizations

Technical and Debug / Field Visualizations · 0.1.0

46 shaders in 6 families. 11 legacy entries are preserved for compatibility.

- Phase portraits — 4 shaders, starting with #231
- Wave fields — 18 shaders, starting with #55
- Cellular automata — 5 shaders, starting with #49
- Vector fields — 6 shaders, starting with #57
- Flow studies — 8 shaders, starting with #74
- Pattern formation — 5 shaders, starting with #46

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs field-visuals ./field-visuals 0.1.0

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
