# Scene Backdrops

Environmental Effects / Scene Backdrops · 0.1.13

296 shaders in 3 families. 1 legacy entries are preserved for compatibility.

- Distant formations — 286 shaders, starting with #2225
- City skylines — 2 shaders, starting with #17
- Landscape scenes — 8 shaders, starting with #114

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs scene-backdrops ./scene-backdrops 0.1.13

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
