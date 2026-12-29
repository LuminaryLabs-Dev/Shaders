# Kinetic Forms

Animation and Deformation / Kinetic Forms · 0.1.10

404 shaders in 5 families. 2 legacy entries are preserved for compatibility.

- Flocking — 362 shaders, starting with #2247
- Folding — 5 shaders, starting with #218
- Oscillators — 2 shaders, starting with #202
- Rhythmic motion — 33 shaders, starting with #36
- Morphing shapes — 2 shaders, starting with #15

## Extract

Run from the repository root with Node 18 or newer. The target folder must be new.

    node exporters/extract-pack.mjs kinetic-forms ./kinetic-forms 0.1.10

The extractor reads the pinned public release, checks source hashes and includes referenced GLSL helpers, the WebGL 2 runtime and original presets. See the generated README for usage.

## Distribution

Review rights to source, recipes, shared files and runtime before sale or redistribution.
